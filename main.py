import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI(
    title="Swarnim Portfolio",
    description="Professional developer portfolio for Swarnim"
)

# Resolve the static directory path
current_dir = os.path.dirname(os.path.abspath(__file__))
static_dir = os.path.join(current_dir, "static")

# Ensure the static directory exists (with its css, js, and img subdirectories)
os.makedirs(os.path.join(static_dir, "css"), exist_ok=True)
os.makedirs(os.path.join(static_dir, "js"), exist_ok=True)
os.makedirs(os.path.join(static_dir, "img"), exist_ok=True)

# Mount the static assets directory at /static
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
async def read_index():
    """Serves the main single-page index.html."""
    index_path = os.path.join(static_dir, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    # Fallback response while files are being set up
    return {
        "status": "ready",
        "message": "FastAPI is running. Please create the static/index.html file."
    }

@app.post("/api/contact")
async def handle_contact_form(payload: dict):
    """
    Mock endpoint to handle portfolio contact form submissions.
    Logs the contact message details and returns a success response.
    """
    name = payload.get("name", "Anonymous")
    email = payload.get("email", "No Email")
    message = payload.get("message", "")
    
    # In a real app, this would send an email or store the message in a database.
    print(f"[CONTACT FORM SUBMISSION] Name: {name} | Email: {email} | Message: {message}")
    
    return {
        "success": True,
        "message": f"Thank you, {name}! Your message has been received."
    }
