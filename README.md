# Swarnim Portfolio Site ⚡

A highly responsive, visually stunning developer portfolio site built with **FastAPI** (Python 3.14+) and modern **Vanilla HTML/CSS/JS**. Featuring a futuristic "Dark & Modern Tech" visual aesthetic with glowing glassmorphism gradients, custom scroll-reveal animations, responsive layouts, and an interactive AJAX-driven contact form.

---

## 🚀 Key Features
- **Aesthetic "Dark & Modern Tech" Styling**: Glow-accented background particles, translucent glassmorphism cards, and interactive hover shifts.
- **FastAPI Core Backend**: Efficient routing of SPA index page, mounted static routes, and structured JSON contact message validation.
- **Pure Vanilla Web Assets**: Fast loading times, offline accessibility, and zero front-end node modules or bundling overhead.
- **Interactivity & Micro-animations**: Intersection Observer animations on scroll, automatic desktop nav item highlighting, fully responsive mobile burger navigation drawer, and dynamic floating toast notifications.
- **Automated Verification**: Rigorous backend route testing configured out-of-the-box.

---

## 🛠️ Tech Stack
- **Backend Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **Server Gateway**: [Uvicorn](https://www.uvicorn.org/)
- **Visuals & Layout**: Vanilla CSS3 Grid, Flexbox, Custom Variables, & Google Fonts
- **Interactivity**: Vanilla ES6 JavaScript (Intersection Observer API, Async/Await Fetch API)
- **Environment Management**: [uv](https://github.com/astral-sh/uv) (Ultra-fast Python package resolver)
- **Unit Testing**: [pytest](https://docs.pytest.org/)

---

## 📂 Architecture Overview
```text
D:\Swarnim-Portfolio\
├── pyproject.toml      # Project metadata & dependency declarations
├── main.py             # FastAPI entry point & API route handlers
├── test_main.py        # Automated backend route test suites
├── README.md           # Documentation
└── static/             # Single-Page Frontend assets
    ├── index.html      # Main HTML document layout
    ├── css/
    │   └── style.css   # Dark Tech glassmorphism and media query responsive styles
    └── js/
        └── app.js      # Intersection Observers, drawer toggles, and form submissions
```

---

## 📦 Getting Started

### 1. Installation & Environment Sync
This project is configured using modern standard `pyproject.toml` schemas. You can use the high-performance package manager [uv](https://github.com/astral-sh/uv) or standard Python virtual environments.

**Using `uv` (Recommended)**:
```powershell
# Installs dependencies & creates virtual environment (.venv)
uv sync
```

**Using Standard `pip` & `venv`**:
```powershell
# Create venv
python -m venv .venv

# Activate venv (Windows)
.venv\Scripts\activate

# Install dependencies
pip install -e .
```

### 2. Run the Development Server
Start the local server with hot reloading:
```powershell
# Direct invocation
.venv\Scripts\uvicorn main:app --reload
```
Once started, navigate to **`http://127.0.0.1:8000`** in your favorite browser.

### 3. Run Automated Tests
Execute the unit tests using `pytest`:
```powershell
.venv\Scripts\pytest
```

---

## 📝 Customization
Feel free to customize this portfolio with your actual content:
- **Details (Name, Title, Bio)**: Edit `static/index.html` (Hero Section).
- **Projects Showcase**: Update the cards within the `<div class="projects-grid">` in `static/index.html`.
- **Experience Timeline**: Change roles, dates, and bullet descriptions in the `<div class="timeline">` container in `static/index.html`.
- **Certifications**: Customize the lists in `<div class="certifications-list">` in `static/index.html`.
