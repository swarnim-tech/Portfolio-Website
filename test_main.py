from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_index():
    """Verify that GET / returns status 200 and serves our semantic index HTML."""
    response = client.get("/")
    assert response.status_code == 200
    assert "Swarnim" in response.text
    assert "<!DOCTYPE html>" in response.text
    assert "Autonomy, Flight Software &amp; AI Researcher" in response.text
    assert 'id="gallery"' in response.text
    assert "Gallery &amp; Milestones" in response.text
    assert "rocket-1.mp4" in response.text

def test_get_css():
    """Verify that the mounted static CSS folder serves our stylesheet successfully."""
    response = client.get("/static/css/style.css")
    assert response.status_code == 200
    assert "body" in response.text
    assert "--accent-cyan" in response.text

def test_get_js():
    """Verify that the static JS file is correctly resolved and served."""
    response = client.get("/static/js/app.js")
    assert response.status_code == 200
    assert "initHeaderScroll" in response.text

def test_contact_form_submission():
    """Verify that a POST request to /api/contact responds with a success status."""
    payload = {
        "name": "Alex Mercer",
        "email": "alex@mercer.dev",
        "message": "Hey Swarnim, I'd like to collaborate on a backend project!"
    }
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 200
    
    data = response.json()
    assert data["success"] is True
    assert "Alex Mercer" in data["message"]

def test_interactive_flow_elements():
    """Verify that all interactive architectural flow components, CSS styles, and JS functions are integrated and served."""
    # 1. Check index.html for interactive cards and the modal container
    index_response = client.get("/")
    assert index_response.status_code == 200
    assert 'data-project="satellite-change"' in index_response.text
    assert 'data-project="rocket-rocketry"' in index_response.text
    assert 'data-project="drone-avoidance"' in index_response.text
    assert 'data-project="flight-software"' in index_response.text
    assert 'class="project-flow-cta"' in index_response.text
    assert 'id="flow-modal"' in index_response.text
    assert 'id="flow-title"' in index_response.text
    assert 'id="flow-subtitle"' in index_response.text
    assert 'id="flow-body"' in index_response.text

    # 2. Check style.css for flow modal classes, active animations and transitions
    css_response = client.get("/static/css/style.css")
    assert css_response.status_code == 200
    assert ".flow-modal" in css_response.text
    assert ".project-flow-cta" in css_response.text
    assert ".flow-line" in css_response.text
    assert "flow-dash-pulse" in css_response.text

    # 3. Check app.js for flow modal initialization and SVG template injection
    js_response = client.get("/static/js/app.js")
    assert js_response.status_code == 200
    assert "initFlowModal" in js_response.text
    assert "projectFlows" in js_response.text
    assert "satellite-change" in js_response.text
    assert "rocket-rocketry" in js_response.text
    assert "drone-avoidance" in js_response.text
    assert "flight-software" in js_response.text

