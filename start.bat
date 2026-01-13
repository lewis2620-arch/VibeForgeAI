@echo off
REM VibeForge AI - Startup Script for Windows
REM This script starts both backend and frontend servers

echo.
echo 🎨 Starting VibeForge AI Platform...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 14 or higher.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed
echo.

REM Start Backend
echo 🚀 Starting Backend Server...
cd backend

REM Check if virtual environment exists
if exist venv\Scripts\activate.bat (
    call venv\Scripts\activate.bat
)

REM Check if dependencies are installed
python -c "import fastapi" >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing backend dependencies...
    pip install -r requirements.txt
)

start "VibeForge Backend" cmd /k python app.py
cd ..

echo ✅ Backend started on http://localhost:8000
echo.

REM Wait for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend
echo 🚀 Starting Frontend Server...
cd frontend

REM Check if node_modules exists
if not exist node_modules (
    echo 📦 Installing frontend dependencies...
    call npm install
)

start "VibeForge Frontend" cmd /k npm start
cd ..

echo ✅ Frontend starting on http://localhost:3000
echo.
echo ================================================
echo 🎉 VibeForge AI is running!
echo ================================================
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Close the command windows to stop the servers
echo ================================================
echo.

pause
