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

### 1. Repository Setup & Cloning
Clone the private repository from GitHub:
```bash
git clone https://github.com/sambhadale-code/swarnim-portfolio.git
cd swarnim-portfolio
```

### 2. Installation & Environment Sync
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

### 3. Run the Development Server
Start the local server with hot reloading:
```powershell
# Direct invocation
.venv\Scripts\uvicorn main:app --reload
```
Once started, navigate to **`http://127.0.0.1:8000`** in your favorite browser.

### 4. Run Automated Tests
Execute the unit tests using `pytest`:
```powershell
.venv\Scripts\pytest
```

---

## 🛠️ Contribution & Commit Conventions

When contributing to this repository, please match the existing structured commit message conventions used in the commit history:

* **`feat:`** / **`config:`**: Introducing new features, layout changes, or initial structure configs (e.g. `feat: Set Autonomous Systems & AI Engineer...`).
* **`bugfix:`**: Resolving bugs or functional errors (e.g. `bugfix: Resolve iPhone projects section rendering lag...`).
* **`style:`**: Styling tweaks, color adjustments, or timeline updates (e.g. `style: Add technical management, SOPs...`).
* **`test:`**: Adding or updating automated backend or DOM unit tests (e.g. `test: Update tagline assertion to check...`).
* **`docs:`**: Modifying or extending documentation (e.g. `docs: Create GEMINI.md...`).
* **`chore:`**: Cleaning dependencies, logs, or miscellaneous project tasks.

---

## 📝 Customization
Feel free to customize this portfolio with your actual content:
- **Details (Name, Title, Bio)**: Edit `static/index.html` (Hero Section).
- **Projects Showcase**: Update the cards within the `<div class="projects-grid">` in `static/index.html`.
- **Experience Timeline**: Change roles, dates, and bullet descriptions in the `<div class="timeline">` container in `static/index.html`.
- **Certifications**: Customize the lists in `<div class="certifications-list">` in `static/index.html`.

---

## ☁️ Vercel Deployment & Namecheap Domain Configuration

This portfolio is configured for zero-overhead, production-ready hosting on [Vercel](https://vercel.com) integrated with [Namecheap](https://www.namecheap.com) for custom domain administration. Because the backend runs on FastAPI alongside responsive assets, Vercel maps and routes traffic correctly using the configuration in `vercel.json`.

### 🌐 Domain Settings & DNS Setup

To connect your Namecheap domain (**`swarnimbhadale.com`**) to your Vercel deployment:

1. **Access Advanced DNS in Namecheap**:
   - Log in to your Namecheap Dashboard, navigate to the **Domain List** tab, and click the **Manage** button next to `swarnimbhadale.com`.
   - Go to the **Advanced DNS** tab at the top.

2. **Configure Host Records**:
   - Delete any default records (like default parking pages or parking CNAMEs) under the **Host Records** list and add these two entries:
     
     | Type | Host | Value | TTL |
     | :--- | :--- | :--- | :--- |
     | **A Record** | `@` | `76.76.21.21` | Automatic |
     | **CNAME Record** | `www` | `cname.vercel-dns.com.` | Automatic |

3. **Vercel Routing Behavior**:
   - **`www.swarnimbhadale.com`**: Set as the **Primary Production Domain** in Vercel (serves the live website securely via HTTPS).
   - **`swarnimbhadale.com`** (Apex): Configured in Vercel to issue a `308 permanent redirect` forwarding apex traffic dynamically to the `www` subdomain.
   - **`swarnim-portfolio-ruby.vercel.app`**: Standard secure allocated Vercel fallback domain.

---

### ⚠️ URGENT: Namecheap contact verification Alert

As seen in the Namecheap dashboard status under **Domain List**, the domain might display an **`ALERT`** badge indicating **`VERIFY CONTACTS`**. 

* **Why this occurs**: ICANN regulations mandate email address verification for all new or updated domain registrations within 15 days.
* **Risk**: If contact verification is neglected, **Namecheap will suspend your domain DNS**, making the website completely inaccessible, even if your DNS records are correct.
* **How to fix**: 
  1. Click **VERIFY CONTACTS** next to your domain in Namecheap to resend the verification email.
  2. Search your email inbox (e.g., `sambhadale@gmail.com`) for a confirmation email from Namecheap (usually from `support@namecheap.com` or `donotreply@namecheap-registrar.com`).
  3. Click the verification link inside the email to immediately clear the alert and keep your domain active.

---

### 🔄 Deployment Pipeline

Once your DNS changes and contact verification are completed:
1. Every time you push a commit to your remote repository (`git push origin main`), Vercel automatically detects the change, triggers a production build, and deploys it.
2. The deployment updates your site live across `www.swarnimbhadale.com` in seconds.

# Portfolio-Website
# Portfolio-Website
