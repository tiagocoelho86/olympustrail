const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/belmonte-trails';

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✓ MongoDB conectado'))
  .catch(err => console.error('✗ Erro MongoDB:', err));

const workoutSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now, required: true },
  type: { type: String, enum: ['trail', 'road', 'core', 'strength'], required: true },
  duration: { type: Number, required: true },
  distance: Number,
  rpe: { type: Number, min: 1, max: 10 },
  notes: String,
  completed: { type: Boolean, default: true },
  elevation: Number
});

const Workout = mongoose.model('Workout', workoutSchema);

app.get('/api/workouts', async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ date: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/workouts', async (req, res) => {
  try {
    const workout = new Workout(req.body);
    await workout.save();
    res.status(201).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/workouts/:id', async (req, res) => {
  try {
    const workout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/workouts/:id', async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.json({ message: 'Treino deletado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const workouts = await Workout.find();
    res.json({
      totalWorkouts: workouts.length,
      totalDuration: workouts.reduce((sum, w) => sum + w.duration, 0),
      totalDistance: workouts.reduce((sum, w) => sum + (w.distance || 0), 0),
      averageRPE: workouts.length ? (workouts.reduce((sum, w) => sum + (w.rpe || 0), 0) / workouts.length).toFixed(1) : 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🏃 API na porta ${PORT}`));
module.exports = app;
