# 🚀 Quick Start Guide - VibeForge AI

Get up and running in 5 minutes!

## Prerequisites Check

```bash
# Check Python version (should be 3.8+)
python --version

# Check Node.js version (should be 14+)
node --version

# Check npm version
npm --version
```

## Installation (3 Minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the App (1 Minute)

### Terminal 1 - Start Backend

```bash
cd backend
python app.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 - Start Frontend

```bash
cd frontend
npm start
```

Your browser will automatically open to `http://localhost:3000`

## First Steps

1. **Accept Disclaimer**: Click "I Agree & Understand" on the disclaimer screen

2. **Try AI Image Creation**:
   - Click "AI Image/Video Creation" tab
   - Enter prompt: "Generate a sci-fi cityscape with neon lights"
   - Click "Next: Customize Settings"
   - Click "Generate"
   - View your AI-generated images!

3. **Try Vibecode App Developer**:
   - Click "Vibecode App Developer" tab
   - Enter prompt: "Build an app to automate file organization"
   - Click "Next: Configure Settings"
   - Click "Generate App"
   - View your generated code!

## Troubleshooting

### Backend won't start
```bash
# Make sure you're in the backend directory
cd backend
# Try with uvicorn directly
uvicorn app:app --reload
```

### Frontend won't start
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules
npm install
npm start
```

### Can't connect to API
- Make sure backend is running on port 8000
- Check browser console for CORS errors
- Restart both backend and frontend

## What's Next?

- Explore different prompts and styles
- Try generating videos
- Build different types of apps
- Toggle between dark/light mode
- Download and share your creations

## Quick Commands

```bash
# View backend API docs
Open browser: http://localhost:8000/docs

# View health check
Open browser: http://localhost:8000/health

# Stop servers
Press Ctrl+C in each terminal
```

Enjoy creating with VibeForge AI! 🎨✨
