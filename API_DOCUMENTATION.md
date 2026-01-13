# 📚 API Documentation - VibeForge AI

Complete API reference for the VibeForge AI backend.

## Base URL

```
http://localhost:8000
```

## Interactive Documentation

FastAPI provides automatic interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Endpoints

### 1. Root Endpoint

Get API information and available endpoints.

**Endpoint**: `GET /`

**Response**:
```json
{
  "message": "AI Vibecoding & Content Creator Platform API",
  "version": "1.0.0",
  "endpoints": [
    "/generate_image_video",
    "/vibecode_app",
    "/health"
  ]
}
```

---

### 2. Health Check

Check if the API is running and healthy.

**Endpoint**: `GET /health`

**Response**:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-13T12:00:00.000000"
}
```

---

### 3. Generate Image/Video

Generate AI-powered images or videos based on a text prompt.

**Endpoint**: `POST /generate_image_video`

**Request Body**:
```json
{
  "prompt": "Generate a sci-fi cityscape with neon lights",
  "style": "cinematic",
  "mood": "energetic",
  "length": 30,
  "content_type": "image"
}
```

**Parameters**:
- `prompt` (string, required): Description of what to generate (min 3 characters)
- `style` (string, optional): Visual style - "cinematic", "artistic", "realistic", "abstract", "minimalist" (default: "cinematic")
- `mood` (string, optional): Mood/atmosphere - "energetic", "cozy", "dramatic", "peaceful", "mysterious" (default: "energetic")
- `length` (integer, optional): Video length in seconds, 15-120 (default: 30, only for videos)
- `content_type` (string, optional): "image" or "video" (default: "image")

**Response** (Success - 200):
```json
{
  "success": true,
  "content_type": "image",
  "prompt": "Generate a sci-fi cityscape with neon lights",
  "style": "cinematic",
  "mood": "energetic",
  "results": [
    {
      "url": "https://example.com/image1.jpg",
      "description": "Futuristic cityscape with neon lights",
      "style": "cyberpunk",
      "id": "abc123",
      "prompt": "Generate a sci-fi cityscape with neon lights",
      "generated_at": "2024-01-13T12:00:00.000000",
      "mood": "energetic"
    }
  ],
  "count": 4,
  "disclaimer": "AI-generated content for creative/educational use only; not for commercial use without verification."
}
```

**Response** (Error - 400):
```json
{
  "detail": "Prompt must be at least 3 characters"
}
```

**Response** (Error - 500):
```json
{
  "detail": "Error message here"
}
```

---

### 4. Generate Vibecode App

Generate a complete app with code based on a text description.

**Endpoint**: `POST /vibecode_app`

**Request Body**:
```json
{
  "prompt": "Build an app to automate file organization",
  "goal": "workflow automation",
  "app_type": "web app",
  "language": "python"
}
```

**Parameters**:
- `prompt` (string, required): Description of the app to build (min 5 characters)
- `goal` (string, optional): Primary goal - "workflow automation", "content creation", "data processing", "ui/ux tool", "business tool" (default: "workflow automation")
- `app_type` (string, optional): App type - "web app", "desktop app", "cli tool", "api service", "mobile app" (default: "web app")
- `language` (string, optional): Programming language - "python" or "javascript" (default: "python")

**Response** (Success - 200):
```json
{
  "success": true,
  "prompt": "Build an app to automate file organization",
  "app_metadata": {
    "app_name": "VibeApp_a1b2c3d4",
    "goal": "workflow automation",
    "app_type": "web app",
    "language": "python",
    "created_at": "2024-01-13T12:00:00.000000"
  },
  "code": "# Complete Python code here...",
  "features": [
    "Task management and scheduling",
    "Automated workflow execution",
    "Status tracking and reporting",
    "Priority-based task handling"
  ],
  "deployment": {
    "platform": "Cloud",
    "url": "https://vibeforge-a1b2c3d4.app",
    "status": "ready",
    "github_export": true
  },
  "language": "python",
  "category": "workflow_automation",
  "disclaimer": "AI-generated code for creative/educational use only; review and test before production use."
}
```

**Response** (Error - 400):
```json
{
  "detail": "Prompt must be at least 5 characters"
}
```

**Response** (Error - 500):
```json
{
  "detail": "Error message here"
}
```

---

### 5. Get Sample Prompts

Get example prompts to help users get started.

**Endpoint**: `GET /sample_prompts`

**Response**:
```json
{
  "image_video": [
    "Generate a sci-fi trailer with epic space battles",
    "Create a fantasy landscape with mystical creatures",
    "Modern minimalist product photography",
    "Action movie trailer with explosions and dramatic music"
  ],
  "vibecode": [
    "Build an app to replace manual workflow with AI automation",
    "Create a content editor with AI suggestions",
    "Design a task management app with priority sorting",
    "Build a no-code form builder with database integration"
  ]
}
```

---

## Error Handling

All endpoints follow consistent error handling:

### Error Response Format
```json
{
  "detail": "Error message describing what went wrong"
}
```

### HTTP Status Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid input parameters
- `500 Internal Server Error`: Server-side error

---

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000` (React development server)
- `http://localhost:3001` (Alternative port)

For production, update the `allow_origins` list in `backend/app.py`.

---

## Rate Limiting

Currently, there is no rate limiting in the MVP. For production deployment, consider implementing:
- Rate limiting per IP address
- API key authentication
- Request throttling

---

## Data Validation

All endpoints use Pydantic models for request validation:

### ImageVideoRequest Model
```python
class ImageVideoRequest(BaseModel):
    prompt: str
    style: Optional[str] = "cinematic"
    length: Optional[int] = 30
    mood: Optional[str] = "energetic"
    content_type: Optional[str] = "image"
```

### VibecodeRequest Model
```python
class VibecodeRequest(BaseModel):
    prompt: str
    goal: Optional[str] = "workflow automation"
    app_type: Optional[str] = "web app"
    language: Optional[str] = "python"
```

---

## Examples

### cURL Examples

**Generate an Image**:
```bash
curl -X POST "http://localhost:8000/generate_image_video" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Futuristic city at night",
    "style": "cinematic",
    "mood": "mysterious",
    "content_type": "image"
  }'
```

**Generate a Video**:
```bash
curl -X POST "http://localhost:8000/generate_image_video" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Epic movie trailer",
    "style": "cinematic",
    "mood": "dramatic",
    "length": 60,
    "content_type": "video"
  }'
```

**Generate a Vibecode App**:
```bash
curl -X POST "http://localhost:8000/vibecode_app" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a task automation tool",
    "goal": "workflow automation",
    "app_type": "cli tool",
    "language": "python"
  }'
```

### Python Examples

```python
import requests

# Generate an image
response = requests.post(
    "http://localhost:8000/generate_image_video",
    json={
        "prompt": "Mystical forest with glowing creatures",
        "style": "artistic",
        "mood": "peaceful",
        "content_type": "image"
    }
)
results = response.json()
print(f"Generated {results['count']} images")

# Generate a vibecode app
response = requests.post(
    "http://localhost:8000/vibecode_app",
    json={
        "prompt": "Build a file organizer app",
        "goal": "workflow automation",
        "language": "python"
    }
)
app_data = response.json()
print(f"App name: {app_data['app_metadata']['app_name']}")
print(f"Features: {app_data['features']}")
```

### JavaScript/Axios Examples

```javascript
// Generate an image
const response = await axios.post('http://localhost:8000/generate_image_video', {
  prompt: 'Abstract geometric art',
  style: 'abstract',
  mood: 'energetic',
  content_type: 'image'
});
console.log(`Generated ${response.data.count} images`);

// Generate a vibecode app
const appResponse = await axios.post('http://localhost:8000/vibecode_app', {
  prompt: 'Create a content management system',
  goal: 'content creation',
  app_type: 'web app',
  language: 'javascript'
});
console.log(`App: ${appResponse.data.app_metadata.app_name}`);
```

---

## Testing

Run the backend tests (if implemented):
```bash
cd backend
pytest
```

Test endpoints manually using the Swagger UI at `http://localhost:8000/docs`.

---

## Production Deployment

For production deployment, consider:

1. **Environment Variables**: Use environment variables for configuration
2. **Database**: Add PostgreSQL/MongoDB for data persistence
3. **Authentication**: Implement JWT-based authentication
4. **API Keys**: Require API keys for access
5. **Rate Limiting**: Add rate limiting per user/IP
6. **HTTPS**: Enable SSL/TLS
7. **Monitoring**: Add logging and monitoring (e.g., Sentry)
8. **Cloud Deployment**: Deploy to AWS, GCP, or Azure

---

## Version History

- **v1.0.0**: Initial MVP release with simulated AI responses

---

For more information, see the main [README.md](README.md) or [QUICKSTART.md](QUICKSTART.md).
