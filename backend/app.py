"""
AI Vibecoding & Content Creator Platform - Backend API
FastAPI backend with simulated AI responses for MVP
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict
import random
import uuid
from datetime import datetime

app = FastAPI(
    title="AI Vibecoding & Content Creator Platform",
    description="Backend API for AI-powered content creation and vibecode app development",
    version="1.0.0"
)

# CORS configuration to allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class ImageVideoRequest(BaseModel):
    prompt: str
    style: Optional[str] = "cinematic"
    length: Optional[int] = 30
    mood: Optional[str] = "energetic"
    content_type: Optional[str] = "image"  # image or video

class VibecodeRequest(BaseModel):
    prompt: str
    goal: Optional[str] = "workflow automation"
    app_type: Optional[str] = "web app"
    language: Optional[str] = "python"

# Simulated AI Responses Database
IMAGE_TEMPLATES = {
    "sci-fi": [
        {
            "url": "https://picsum.photos/seed/scifi1/800/600",
            "description": "Futuristic cityscape with neon lights and flying vehicles",
            "style": "cyberpunk",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/scifi2/800/600",
            "description": "Space station orbiting a distant planet with nebula background",
            "style": "space opera",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/scifi3/800/600",
            "description": "AI robot in a high-tech laboratory environment",
            "style": "tech noir",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/scifi4/800/600",
            "description": "Holographic interface with digital data streams",
            "style": "digital art",
            "id": str(uuid.uuid4())
        }
    ],
    "fantasy": [
        {
            "url": "https://picsum.photos/seed/fantasy1/800/600",
            "description": "Mystical forest with glowing magical creatures",
            "style": "ethereal",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/fantasy2/800/600",
            "description": "Ancient castle on a floating island in the clouds",
            "style": "epic fantasy",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/fantasy3/800/600",
            "description": "Dragon soaring over mountain peaks at sunset",
            "style": "mythical",
            "id": str(uuid.uuid4())
        }
    ],
    "modern": [
        {
            "url": "https://picsum.photos/seed/modern1/800/600",
            "description": "Minimalist urban architecture with clean lines",
            "style": "contemporary",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/modern2/800/600",
            "description": "Sleek product design with geometric patterns",
            "style": "minimalist",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://picsum.photos/seed/modern3/800/600",
            "description": "Abstract art with vibrant color gradients",
            "style": "abstract modern",
            "id": str(uuid.uuid4())
        }
    ]
}

VIDEO_TEMPLATES = {
    "trailer": [
        {
            "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            "thumbnail": "https://picsum.photos/seed/trailer1/400/300",
            "description": "Epic sci-fi trailer with dramatic orchestral score",
            "duration": "30s",
            "style": "cinematic",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
            "thumbnail": "https://picsum.photos/seed/trailer2/400/300",
            "description": "Action-packed adventure trailer with explosive sequences",
            "duration": "45s",
            "style": "high-energy",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            "thumbnail": "https://picsum.photos/seed/trailer3/400/300",
            "description": "Mystery thriller trailer with suspenseful atmosphere",
            "duration": "60s",
            "style": "dark moody",
            "id": str(uuid.uuid4())
        }
    ],
    "film": [
        {
            "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            "thumbnail": "https://picsum.photos/seed/film1/400/300",
            "description": "Professional quality short film with narrative arc",
            "duration": "2m",
            "style": "documentary",
            "id": str(uuid.uuid4())
        },
        {
            "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
            "thumbnail": "https://picsum.photos/seed/film2/400/300",
            "description": "Cinematic storytelling with beautiful cinematography",
            "duration": "90s",
            "style": "artistic",
            "id": str(uuid.uuid4())
        }
    ]
}

CODE_TEMPLATES = {
    "workflow_automation": {
        "python": '''# AI-Powered Workflow Automation App
import os
from datetime import datetime

class WorkflowAutomation:
    """
    Automated workflow management system
    """

    def __init__(self, workflow_name):
        self.workflow_name = workflow_name
        self.tasks = []
        self.created_at = datetime.now()

    def add_task(self, task_name, priority="medium"):
        """Add a task to the workflow"""
        task = {
            "name": task_name,
            "priority": priority,
            "status": "pending",
            "created": datetime.now()
        }
        self.tasks.append(task)
        print(f"Task '{task_name}' added to {self.workflow_name}")

    def execute_workflow(self):
        """Execute all tasks in the workflow"""
        print(f"\\nExecuting workflow: {self.workflow_name}")
        for task in self.tasks:
            print(f"Processing: {task['name']}")
            task['status'] = 'completed'
        print("Workflow completed!")

    def get_status(self):
        """Get current workflow status"""
        completed = sum(1 for t in self.tasks if t['status'] == 'completed')
        total = len(self.tasks)
        return f"{completed}/{total} tasks completed"

# Example usage
if __name__ == "__main__":
    workflow = WorkflowAutomation("Content Creation Pipeline")
    workflow.add_task("Generate AI content", "high")
    workflow.add_task("Review and edit", "medium")
    workflow.add_task("Export and share", "high")
    workflow.execute_workflow()
    print(workflow.get_status())
''',
        "javascript": '''// AI-Powered Workflow Automation App
class WorkflowAutomation {
  constructor(workflowName) {
    this.workflowName = workflowName;
    this.tasks = [];
    this.createdAt = new Date();
  }

  addTask(taskName, priority = "medium") {
    const task = {
      name: taskName,
      priority: priority,
      status: "pending",
      created: new Date()
    };
    this.tasks.push(task);
    console.log(`Task '${taskName}' added to ${this.workflowName}`);
  }

  executeWorkflow() {
    console.log(`\\nExecuting workflow: ${this.workflowName}`);
    this.tasks.forEach(task => {
      console.log(`Processing: ${task.name}`);
      task.status = 'completed';
    });
    console.log("Workflow completed!");
  }

  getStatus() {
    const completed = this.tasks.filter(t => t.status === 'completed').length;
    const total = this.tasks.length;
    return `${completed}/${total} tasks completed`;
  }
}

// Example usage
const workflow = new WorkflowAutomation("Content Creation Pipeline");
workflow.addTask("Generate AI content", "high");
workflow.addTask("Review and edit", "medium");
workflow.addTask("Export and share", "high");
workflow.executeWorkflow();
console.log(workflow.getStatus());
'''
    },
    "content_editor": {
        "python": '''# AI-Powered Content Editor
import re
from typing import List, Dict

class AIContentEditor:
    """
    Smart content editing with AI-powered suggestions
    """

    def __init__(self):
        self.content = ""
        self.edits = []

    def load_content(self, text: str):
        """Load content for editing"""
        self.content = text
        return f"Loaded {len(text)} characters"

    def auto_format(self):
        """Automatically format content"""
        # Remove extra whitespace
        formatted = re.sub(r'\\s+', ' ', self.content)
        # Capitalize sentences
        formatted = '. '.join(s.strip().capitalize()
                             for s in formatted.split('.'))
        self.content = formatted
        self.edits.append("Auto-formatted content")
        return formatted

    def suggest_improvements(self) -> List[Dict]:
        """AI-powered content improvement suggestions"""
        suggestions = [
            {
                "type": "grammar",
                "message": "Consider using active voice",
                "confidence": 0.85
            },
            {
                "type": "style",
                "message": "Sentence could be more concise",
                "confidence": 0.72
            },
            {
                "type": "engagement",
                "message": "Add more descriptive language",
                "confidence": 0.90
            }
        ]
        return suggestions

    def export(self, format: str = "txt") -> str:
        """Export content in various formats"""
        if format == "html":
            return f"<article>{self.content}</article>"
        elif format == "markdown":
            return f"# Content\\n\\n{self.content}"
        return self.content

# Example usage
if __name__ == "__main__":
    editor = AIContentEditor()
    editor.load_content("Your content here...")
    editor.auto_format()
    suggestions = editor.suggest_improvements()
    print(f"Generated {len(suggestions)} AI suggestions")
''',
        "javascript": '''// AI-Powered Content Editor
class AIContentEditor {
  constructor() {
    this.content = "";
    this.edits = [];
  }

  loadContent(text) {
    this.content = text;
    return `Loaded ${text.length} characters`;
  }

  autoFormat() {
    // Remove extra whitespace
    let formatted = this.content.replace(/\\s+/g, ' ');
    // Capitalize sentences
    formatted = formatted.split('. ')
      .map(s => s.trim().charAt(0).toUpperCase() + s.slice(1))
      .join('. ');
    this.content = formatted;
    this.edits.push("Auto-formatted content");
    return formatted;
  }

  suggestImprovements() {
    const suggestions = [
      {
        type: "grammar",
        message: "Consider using active voice",
        confidence: 0.85
      },
      {
        type: "style",
        message: "Sentence could be more concise",
        confidence: 0.72
      },
      {
        type: "engagement",
        message: "Add more descriptive language",
        confidence: 0.90
      }
    ];
    return suggestions;
  }

  export(format = "txt") {
    if (format === "html") {
      return `<article>${this.content}</article>`;
    } else if (format === "markdown") {
      return `# Content\\n\\n${this.content}`;
    }
    return this.content;
  }
}

// Example usage
const editor = new AIContentEditor();
editor.loadContent("Your content here...");
editor.autoFormat();
const suggestions = editor.suggestImprovements();
console.log(`Generated ${suggestions.length} AI suggestions`);
'''
    },
    "app_builder": {
        "python": '''# AI-Powered App Builder
from typing import Dict, List
import json

class VibeCodeAppBuilder:
    """
    No-code/low-code app builder with AI assistance
    """

    def __init__(self, app_name: str):
        self.app_name = app_name
        self.components = []
        self.routes = []
        self.database_schema = {}

    def add_component(self, component_type: str, props: Dict):
        """Add a UI component to the app"""
        component = {
            "id": len(self.components) + 1,
            "type": component_type,
            "props": props
        }
        self.components.append(component)
        print(f"Added {component_type} component")

    def create_route(self, path: str, component_id: int):
        """Create a route for navigation"""
        route = {
            "path": path,
            "component": component_id
        }
        self.routes.append(route)
        print(f"Route created: {path}")

    def define_data_model(self, model_name: str, fields: Dict):
        """Define database schema"""
        self.database_schema[model_name] = fields
        print(f"Data model '{model_name}' created")

    def generate_code(self) -> str:
        """Generate full application code"""
        config = {
            "name": self.app_name,
            "components": self.components,
            "routes": self.routes,
            "database": self.database_schema
        }
        return json.dumps(config, indent=2)

    def deploy(self) -> str:
        """Simulate app deployment"""
        return f"App '{self.app_name}' ready for deployment!"

# Example usage
if __name__ == "__main__":
    app = VibeCodeAppBuilder("MyAwesomeApp")
    app.add_component("Header", {"title": "Welcome"})
    app.add_component("Form", {"fields": ["name", "email"]})
    app.create_route("/", 1)
    app.define_data_model("User", {"name": "string", "email": "string"})
    print(app.generate_code())
    print(app.deploy())
''',
        "javascript": '''// AI-Powered App Builder
class VibeCodeAppBuilder {
  constructor(appName) {
    this.appName = appName;
    this.components = [];
    this.routes = [];
    this.databaseSchema = {};
  }

  addComponent(componentType, props) {
    const component = {
      id: this.components.length + 1,
      type: componentType,
      props: props
    };
    this.components.push(component);
    console.log(`Added ${componentType} component`);
  }

  createRoute(path, componentId) {
    const route = {
      path: path,
      component: componentId
    };
    this.routes.push(route);
    console.log(`Route created: ${path}`);
  }

  defineDataModel(modelName, fields) {
    this.databaseSchema[modelName] = fields;
    console.log(`Data model '${modelName}' created`);
  }

  generateCode() {
    const config = {
      name: this.appName,
      components: this.components,
      routes: this.routes,
      database: this.databaseSchema
    };
    return JSON.stringify(config, null, 2);
  }

  deploy() {
    return `App '${this.appName}' ready for deployment!`;
  }
}

// Example usage
const app = new VibeCodeAppBuilder("MyAwesomeApp");
app.addComponent("Header", { title: "Welcome" });
app.addComponent("Form", { fields: ["name", "email"] });
app.createRoute("/", 1);
app.defineDataModel("User", { name: "string", email: "string" });
console.log(app.generateCode());
console.log(app.deploy());
'''
    }
}

def detect_category(prompt: str, categories: dict) -> str:
    """Detect category from prompt"""
    prompt_lower = prompt.lower()
    for category in categories.keys():
        if category in prompt_lower or any(word in prompt_lower for word in category.split('-')):
            return category
    return list(categories.keys())[0]

def detect_goal_category(prompt: str) -> str:
    """Detect goal category for vibecode apps"""
    prompt_lower = prompt.lower()
    if any(word in prompt_lower for word in ["workflow", "automation", "automate"]):
        return "workflow_automation"
    elif any(word in prompt_lower for word in ["edit", "editor", "content", "text"]):
        return "content_editor"
    else:
        return "app_builder"

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AI Vibecoding & Content Creator Platform API",
        "version": "1.0.0",
        "endpoints": [
            "/generate_image_video",
            "/vibecode_app",
            "/health"
        ]
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }

@app.post("/generate_image_video")
async def generate_image_video(request: ImageVideoRequest):
    """
    Generate AI images or videos based on prompt
    Simulates AI generation for MVP
    """
    try:
        if not request.prompt or len(request.prompt) < 3:
            raise HTTPException(status_code=400, detail="Prompt must be at least 3 characters")

        # Detect content category
        if request.content_type == "video":
            category = "trailer" if "trailer" in request.prompt.lower() else "film"
            templates = VIDEO_TEMPLATES
        else:
            category = detect_category(request.prompt, IMAGE_TEMPLATES)
            templates = IMAGE_TEMPLATES

        # Get templates for category
        available_templates = templates.get(category, list(templates.values())[0])

        # Randomly select 3-5 results
        num_results = random.randint(3, min(5, len(available_templates)))
        results = random.sample(available_templates, num_results)

        # Add metadata
        for result in results:
            result['prompt'] = request.prompt
            result['generated_at'] = datetime.now().isoformat()
            result['mood'] = request.mood
            if request.content_type == "video":
                result['length'] = f"{request.length}s"

        return {
            "success": True,
            "content_type": request.content_type,
            "prompt": request.prompt,
            "style": request.style,
            "mood": request.mood,
            "results": results,
            "count": len(results),
            "disclaimer": "AI-generated content for creative/educational use only; not for commercial use without verification."
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/vibecode_app")
async def generate_vibecode_app(request: VibecodeRequest):
    """
    Generate vibecode app based on prompt
    Returns code templates and app configuration
    """
    try:
        if not request.prompt or len(request.prompt) < 5:
            raise HTTPException(status_code=400, detail="Prompt must be at least 5 characters")

        # Detect goal category
        goal_category = detect_goal_category(request.prompt)

        # Get code template
        templates = CODE_TEMPLATES.get(goal_category, CODE_TEMPLATES["app_builder"])
        code = templates.get(request.language, templates.get("python"))

        # Generate app metadata
        app_metadata = {
            "app_name": f"VibeApp_{uuid.uuid4().hex[:8]}",
            "goal": request.goal,
            "app_type": request.app_type,
            "language": request.language,
            "created_at": datetime.now().isoformat()
        }

        # Generate features list
        features = []
        if "workflow" in request.prompt.lower() or "automation" in request.prompt.lower():
            features = [
                "Task management and scheduling",
                "Automated workflow execution",
                "Status tracking and reporting",
                "Priority-based task handling"
            ]
        elif "edit" in request.prompt.lower() or "content" in request.prompt.lower():
            features = [
                "AI-powered content analysis",
                "Auto-formatting capabilities",
                "Smart suggestions engine",
                "Multi-format export (HTML, Markdown, TXT)"
            ]
        else:
            features = [
                "Component-based architecture",
                "Routing and navigation",
                "Data model management",
                "One-click deployment"
            ]

        # Generate deployment info
        deployment = {
            "platform": "Cloud",
            "url": f"https://vibeforge-{uuid.uuid4().hex[:8]}.app",
            "status": "ready",
            "github_export": True
        }

        return {
            "success": True,
            "prompt": request.prompt,
            "app_metadata": app_metadata,
            "code": code,
            "features": features,
            "deployment": deployment,
            "language": request.language,
            "category": goal_category,
            "disclaimer": "AI-generated code for creative/educational use only; review and test before production use."
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/sample_prompts")
async def get_sample_prompts():
    """Get sample prompts for users"""
    return {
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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
