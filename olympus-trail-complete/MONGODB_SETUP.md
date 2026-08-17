# MongoDB Setup Guide

## Option 1: Local MongoDB (Development)

### Mac - Using Homebrew

#### 1. Install MongoDB
```bash
# Install MongoDB Community Edition
brew tap mongodb/brew
brew install mongodb-community

# Verify installation
mongod --version
```

#### 2. Start MongoDB Service
```bash
# Start MongoDB in background
brew services start mongodb-community

# Verify it's running
brew services list
```

You should see `mongodb-community` with status `started`.

#### 3. Connect to MongoDB
```bash
# Open MongoDB shell
mongosh
```

You should see:
```
test>
```

#### 4. Create Database & User (Optional)
```javascript
// In mongosh shell
use belmonte-trails
db.workouts.insertOne({ test: true })
exit
```

#### 5. Backend Configuration
No `.env` file needed for local development. The backend defaults to:
```
mongodb://localhost:27017/belmonte-trails
```

#### 6. Stop MongoDB (when done)
```bash
brew services stop mongodb-community
```

---

## Option 2: MongoDB Atlas (Cloud) - Recommended for Production

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with email or Google
4. Create account

### Step 2: Create a Cluster
1. Click "Create" (or "Build a Cluster")
2. Choose **Free Tier** (M0 - always free)
3. Select region closest to you (e.g., `EU-Ireland` for Portugal)
4. Click "Create Cluster"
5. Wait 2-3 minutes for cluster to deploy

### Step 3: Create Database User
1. Left sidebar → "Security" → "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `runner` (or whatever you prefer)
5. Password: Generate secure password (copy it!)
6. Database User Privileges: `Built-in role: readWriteAnyDatabase`
7. Click "Add User"

### Step 4: Allow Network Access
1. Left sidebar → "Security" → "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - ⚠️ For production, use specific IPs instead
4. Click "Confirm"

### Step 5: Get Connection String
1. Click "Clusters" (left sidebar)
2. Click "Connect" on your cluster
3. Choose "Drivers"
4. Select "Node.js"
5. Copy the connection string:
```
mongodb+srv://runner:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
6. Replace `<password>` with your actual password

### Step 6: Backend Configuration
Create `.env` file in backend folder:

```bash
cd backend
touch .env
```

Edit `.env`:
```
MONGODB_URI=mongodb+srv://runner:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/belmonte-trails?retryWrites=true&w=majority
PORT=5000
```

Replace:
- `YOUR_PASSWORD` → your database user password
- `cluster0.xxxxx` → your actual cluster info

---

## Testing MongoDB Connection

### 1. Test Local MongoDB
```bash
# Terminal 1: Make sure MongoDB is running
brew services start mongodb-community

# Terminal 2: Start backend
cd backend
npm install
npm start
```

You should see:
```
✓ MongoDB conectado
🏃 API na porta 5000
```

### 2. Test MongoDB Atlas
```bash
# Set environment variable
export MONGODB_URI="mongodb+srv://runner:PASSWORD@cluster0.xxxxx.mongodb.net/belmonte-trails?retryWrites=true&w=majority"

# Start backend
npm start
```

You should see:
```
✓ MongoDB conectado
🏃 API na porta 5000
```

### 3. Test API Endpoints

#### Create a workout
```bash
curl -X POST http://localhost:5000/api/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-08-17T10:00:00Z",
    "type": "trail",
    "duration": 60,
    "distance": 12.5,
    "rpe": 8,
    "notes": "Great run at Belmonte!",
    "elevation": 450
  }'
```

You should get back the workout with an `_id`.

#### Get all workouts
```bash
curl http://localhost:5000/api/workouts
```

#### Get stats
```bash
curl http://localhost:5000/api/stats
```

---

## Troubleshooting

### "Connection refused" error
- ✅ Check MongoDB is running: `brew services list`
- ✅ Start it: `brew services start mongodb-community`

### "Authentication failed" with Atlas
- ✅ Check password in connection string (no special chars without URL encoding)
- ✅ Verify IP address is whitelisted
- ✅ Check database user exists in "Database Access"

### "Invalid connection string"
- ✅ Make sure you replaced `<password>` and `<cluster-name>`
- ✅ Connection string should NOT have angle brackets `< >`

### Database already exists error
- ✅ That's fine! MongoDB creates it automatically on first write

---

## Next Steps

1. ✅ Choose Local or Atlas
2. ✅ Set up MongoDB
3. ✅ Test connection with curl
4. ✅ Create frontend App.jsx component
5. ✅ Run full app: `npm start` in both backend & frontend

---

## Quick Reference

| Method | Connection String | Best For |
|--------|------------------|----------|
| **Local** | `mongodb://localhost:27017/belmonte-trails` | Development |
| **Atlas** | `mongodb+srv://user:pass@cluster.mongodb.net/...` | Production |

