# 🏃 OLYMPUS TRAIL - Belmonte Runners

Trail running workout tracker with React frontend and Node.js backend.

## 📋 Quick Start

### Prerequisites
- Node.js installed (https://nodejs.org/)
- MongoDB running locally OR MongoDB Atlas account

### Local Setup (15 minutes)

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
REACT_APP_API_URL=http://localhost:5000/api npm start
```

App opens at: http://localhost:3000

### Test It
1. Click "+ Novo Treino"
2. Fill in workout details
3. Click "✓ Salvar"
4. See workout in list!

## 🌍 Deploy to Cloud

### 1. MongoDB Atlas (Free)
- Go to https://mongodb.com/cloud/atlas
- Create free account + cluster
- Get connection string
- Update `backend/.env` with `MONGODB_URI=your-string`

### 2. Render (Backend) - Free
- Go to https://render.com
- Deploy as Web Service
- Add environment variable: `MONGODB_URI=your-string`
- Note the URL (e.g., https://your-app.onrender.com)

### 3. Vercel (Frontend) - Free
- Go to https://vercel.com
- Deploy frontend
- Set `REACT_APP_API_URL=your-render-url/api`
- Live!

## 📁 Structure

```
olympus-trail/
├── backend/
│   ├── server.js (API)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## 🎨 Brand Colors
- Primary: #BFFF00 (Lime Green)
- Secondary: #000000 (Black)
- Accent: #F5F5F5 (Light Grey)

## 📚 More Info
- See OLYMPUS_TRAIL_BRAND_GUIDE.md for branding
- See deployment_guide.md for detailed cloud setup
- See QUICK_START.md for troubleshooting

---

Built with ❤️ by Belmonte Runners
