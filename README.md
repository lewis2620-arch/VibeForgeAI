# 🎨 VibeForge AI - AI Vibecoding & Content Creator Platform

A fun, educational, and AI-powered development tool for users aged 16-50 who want to create and develop AI-generated content (images, videos, and vibecode apps) without technical expertise.

## 🚀 Features

### 🎬 AI Image/Video Creation Module
- **AI Image Generation**: Create custom AI art with various styles (cinematic, artistic, realistic, abstract, minimalist)
- **AI Video Creation**: Generate professional movie trailers and videos with customizable length, mood, and style
- **Output Carousel**: View 3-5 AI-generated results with thumbnails and descriptions
- **Download & Share**: Export your creations and share them easily

### ⚡ Vibecode App Developer Module
- **No-Code/Low-Code App Building**: Create apps without coding experience
- **AI-Powered Code Generation**: Generate Python or JavaScript code based on your app idea
- **Multiple App Types**: Workflow automation, content editors, task management, and more
- **Export Options**: Download code, export to GitHub, or deploy to cloud
- **Interactive Code Editor**: View, edit, and customize generated code

### 🎯 Core Features
- **Dark/Light Mode**: Choose your preferred theme
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Stepper Flow**: Intuitive step-by-step creation process
- **Sample Prompts**: Get started quickly with pre-built examples
- **Disclaimer System**: Educational use disclaimer with acceptance required

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern Python web framework for building APIs
- **Uvicorn**: ASGI server for FastAPI
- **Pydantic**: Data validation and settings management

### Frontend
- **React 18**: Modern JavaScript library for building user interfaces
- **Material-UI (MUI)**: Comprehensive React component library
- **Axios**: HTTP client for API calls
- **html2canvas**: Screenshot and export functionality

## 📋 Prerequisites

- **Python**: Version 3.8 or higher
- **Node.js**: Version 14 or higher
- **npm**: Version 6 or higher (comes with Node.js)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd VibeForgeAI
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Or use a virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install Node.js dependencies
npm install
```

## 🚀 Running the Application

### Start Backend Server

```bash
# From the backend directory
cd backend
python app.py

# Or with uvicorn directly
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at: `http://localhost:8000`

API Documentation (Swagger UI): `http://localhost:8000/docs`

### Start Frontend Development Server

```bash
# From the frontend directory (in a new terminal)
cd frontend
npm start
```

The React app will automatically open in your browser at: `http://localhost:3000`

## 📁 Project Structure

```
VibeForgeAI/
├── backend/
│   ├── app.py                 # Main FastAPI application
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── DisclaimerBanner.js          # Disclaimer component
│   │   │   ├── ImageVideoCreator.js         # AI image/video module
│   │   │   └── VibecodeAppDeveloper.js      # Vibecode app module
│   │   ├── App.js            # Main React component
│   │   └── index.js          # React entry point
│   └── package.json          # Node.js dependencies
└── README.md                 # This file
```

## 🎯 Usage Guide

### AI Image/Video Creation

1. **Enter Prompt**: Describe what you want to create
   - Choose between Image or Video content type
   - Use sample prompts for inspiration

2. **Customize Settings**:
   - Select style (cinematic, artistic, realistic, etc.)
   - Choose mood (energetic, cozy, dramatic, etc.)
   - Adjust video length (15-120 seconds) for videos

3. **Generate & View**:
   - View 3-5 AI-generated results
   - Download individual creations
   - Share with others

### Vibecode App Developer

1. **Define App Idea**: Describe the app you want to build
   - Use sample app ideas for inspiration

2. **Configure Settings**:
   - Choose primary goal (workflow automation, content creation, etc.)
   - Select app type (web app, desktop app, CLI tool, etc.)
   - Pick programming language (Python or JavaScript)

3. **Generate & Export**:
   - View generated code with full functionality
   - Copy code to clipboard
   - Download as a file
   - Export to GitHub (simulation)
   - View included features and deployment options

## 🌐 API Endpoints

### Backend API

- `GET /` - Root endpoint with API information
- `GET /health` - Health check endpoint
- `POST /generate_image_video` - Generate AI images or videos
  - Request body: `{ prompt, style, mood, length, content_type }`
- `POST /vibecode_app` - Generate vibecode app
  - Request body: `{ prompt, goal, app_type, language }`
- `GET /sample_prompts` - Get sample prompts for users

## 🎨 Design Features

### Color Palette
- **Primary**: Blue (#2196f3) - Professional and creative
- **Secondary**: Green (#4caf50) - Growth and innovation
- **Dark Mode**: Optimized for low-light environments
- **Light Mode**: Clean and modern

### UI/UX Highlights
- Material Design principles
- Responsive grid layout
- Smooth transitions and animations
- Loading states and error handling
- Toast notifications
- Modal dialogs for additional information

## 🔒 Disclaimer

**⚠️ For Creative/Educational Use Only**

This platform is designed for creative exploration and educational purposes. All AI-generated content (images, videos, and code) is provided for:

- Personal creative projects and learning
- Educational research and experimentation
- Prototyping and proof-of-concept development
- Non-commercial artistic expression

**Not for Commercial Use Without Verification**

Commercial use requires proper licensing, rights verification, and compliance with applicable laws.

## 🎯 Target Audience

- **Ages**: 16-50
- **Creators**: Artists, designers, content creators
- **Gamers**: Looking to create game assets or mods
- **Non-tech enthusiasts**: Want to build apps without coding
- **Students**: Learning about AI and development
- **Hobbyists**: Exploring creative AI applications

## 🤝 Contributing

This is an MVP (Minimum Viable Product) designed for educational purposes. Contributions, suggestions, and feedback are welcome!

## 📝 Development Notes

### MVP Implementation
- Simulated AI responses for demonstration purposes
- No actual AI API calls (OpenAI, Claude) required
- Uses placeholder images and videos
- Code templates pre-defined for common use cases

### Production Considerations
For a production version, consider:
- Integration with real AI APIs (OpenAI, Anthropic, etc.)
- User authentication and authorization
- Database for storing user creations
- Cloud storage for generated content
- Payment processing for premium features
- Rate limiting and API key management
- Advanced code generation with real AI models

## 🐛 Troubleshooting

### Backend Issues
- **Port already in use**: Change the port in `app.py` or kill the process using port 8000
- **Import errors**: Ensure all dependencies are installed with `pip install -r requirements.txt`
- **CORS errors**: Check that CORS is properly configured in `app.py`

### Frontend Issues
- **Module not found**: Run `npm install` to install all dependencies
- **Port 3000 in use**: React will prompt to use a different port
- **API connection failed**: Ensure backend is running on `http://localhost:8000`

### Common Solutions
```bash
# Reset node modules
cd frontend
rm -rf node_modules package-lock.json
npm install

# Reset Python environment
cd backend
rm -rf venv
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository.

## 📄 License

This project is for educational purposes. Please review the disclaimer before using any generated content.

## 🙏 Acknowledgments

- **FastAPI**: For the excellent Python web framework
- **React**: For the powerful UI library
- **Material-UI**: For the beautiful component library
- **The AI Community**: For inspiration and innovation

---

**Built with ❤️ for creativity, education, and innovation**

*VibeForge AI - Where Creativity Meets Technology*
