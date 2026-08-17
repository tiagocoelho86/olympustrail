# 🚀 SETUP GUIDE

## MAC SETUP

### 1. Install Node.js
```bash
# Install via Homebrew
brew install node

# Verify
node -v
npm -v
```

### 2. Run Locally
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
REACT_APP_API_URL=http://localhost:5000/api npm start
```

### 3. Test
- Open http://localhost:3000
- Click "+ Novo Treino"
- Add a workout
- Click "✓ Salvar"
- See it appear in the list!

## DEPLOY TO VERCEL (15 min)

### Step 1: GitHub
1. Go to https://github.com/signup
2. Create account
3. Go to https://github.com/new
4. Name: `olympus-trail-app`
5. Create repository

### Step 2: Upload Code
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/olympus-trail-app.git
git branch -M main
git push -u origin main
```

### Step 3: MongoDB
1. Go to https://mongodb.com/cloud/atlas
2. Create free account + cluster
3. Get connection string

### Step 4: Render (Backend)
1. Go to https://render.com
2. New Web Service
3. Select your GitHub repo
4. Add environment: `MONGODB_URI=your-string`
5. Deploy
6. Note the URL (e.g., https://your-app.onrender.com)

### Step 5: Vercel (Frontend)
1. Go to https://vercel.com
2. Import project
3. Add environment: `REACT_APP_API_URL=https://your-render-url/api`
4. Deploy

### Done!
Your app is now live at: https://your-app.vercel.app

---

Questions? See deployment_guide.md
