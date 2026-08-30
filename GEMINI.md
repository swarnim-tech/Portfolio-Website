# Swarnim Portfolio - Instruction Context (`GEMINI.md`)

This document serves as the foundational instructional context and engineering guidelines for Gemini CLI interactions in the `Swarnim-Portfolio` workspace.

---

## 🚀 Project Overview

A highly optimized, modern Single Page Application (SPA) developer portfolio for **Swarnim Bhadale**. It uses a lightweight, efficient tech stack designed for fast initial load times, high-signal interactive layouts, and zero-overhead maintenance.

### Key Technologies:
* **Backend Framework**: Python 3.14+ with [FastAPI](https://fastapi.tiangolo.com/) (routing, static mounting, and contact form schema validation).
* **Package & Environment Manager**: [uv](https://github.com/astral-sh/uv) (ultra-fast Python package resolver).
* **Frontend Assets**: Raw Vanilla HTML5, modern Vanilla CSS3 (Flexbox, Grid, custom properties), and Vanilla ES6+ JavaScript. **No frontend bundlers, Node modules, or complex build steps exist.**
* **Testing Suite**: [pytest](https://docs.pytest.org/) for backend route integrity and DOM verification.
* **Hosting Platform**: [Vercel](https://vercel.com) (production builds routed automatically via `vercel.json` and static re-writes).
* **Registrar**: [Namecheap](https://namecheap.com) (advanced DNS records mapping `76.76.21.21` and `cname.vercel-dns.com`).
* **VCS & Remote**: Private GitHub Repository (`https://github.com/sambhadale-code/swarnim-portfolio`).

### Codebase Architecture:
```text
D:\Swarnim-Portfolio\
├── pyproject.toml          # Python dependencies & pyproject definitions
├── main.py                 # FastAPI application routes & static mounts
├── test_main.py            # Automated integration and unit tests
├── README.md               # User-facing project documentation
├── vercel.json             # Vercel deployment route mapping instructions
└── static/                 # All single-page client-side web assets
    ├── index.html          # Main SPA page markup
    ├── css/
    │   └── style.css       # Custom properties, layout sheets, and media queries
    └── js/
        └── app.js          # Interactive modals, lightboxes, AJAX contact forms
```

---

## 🛠️ Building, Running & Testing

Always use the high-performance `uv` package manager to orchestrate environment commands:

### 1. Synchronize Dependencies
Creates `.venv` and syncs all packages defined in `pyproject.toml`:
```powershell
uv sync
```

### 2. Start Local Development Server
Launches the FastAPI server with hot-reloading:
```powershell
uv run uvicorn main:app --reload
```
Once active, visit the workspace locally at **`http://127.0.0.1:8000`**.

### 3. Run Automated Tests
Execute the unit testing suites to ensure endpoint/routing stability:
```powershell
uv run pytest
```

---

## 📌 Development Conventions & Standards

When extending, refactoring, or optimizing this codebase, always adhere strictly to the following architectural patterns and constraints:

### 1. Frontend Philosophy: "Vanilla First"
* **No Bloat**: Never add JavaScript frameworks (React, Vue, Angular) or external UI kits (Tailwind, Bootstrap) unless explicitly instructed. Lean on pure, highly performant CSS3 and native web APIs.
* **Direct Manipulation**: Use modern ES6 features (`const/let`, arrow functions, template literals, `Async/Await` Fetch API).

### 2. Cross-Browser & iOS Safari Support (WebKit)
* **Hardware Accelerated Blurs**: Safari requires `-webkit-backdrop-filter` to trigger GPU hardware acceleration for glassmorphism blurs. Always write them together:
  ```css
  .element {
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
  }
  ```
* **Touch Screen Responsiveness**: Disallow hover-state loops on mobile. For instance, do not attach `mouseenter` / `mouseleave` handlers to play video preview loops in the gallery timeline on touch devices (`'ontouchstart' in window || navigator.maxTouchPoints > 0`). This prevents double-fetching media and browser stuttering.

### 3. Scroll Reveal & IntersectionObserver Safeguards
* **Avoid Mobile Blank Pages**: Large, tall sections on small viewports fail to reliably satisfy `IntersectionObserver` thresholds (e.g. `15%` of 3000px height is larger than standard screen heights). This keeps sections invisible at `opacity: 0`.
* **Universal Bypass**: Immediately reveal all scroll-reveal elements on mobile, tablet, or touch-screen viewports.
  * **JS Bypass**:
    ```javascript
    const isTouchOrMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 1024;
    if (isTouchOrMobile) {
        revealElements.forEach(element => element.classList.add('active'));
        return;
    }
    ```
  * **CSS Media Feature Fallback**:
    ```css
    @media (max-width: 1024px), (pointer: coarse) {
        .scroll-reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
        }
    }
    ```

### 4. Git & Version Control Guidelines
* **Structured Commit Prefixes**: Future commits must strictly align with the established repository prefix standards:
  * `feat:` / `config:` (new features, layouts, configurations)
  * `bugfix:` (functional or browser-rendering bug resolutions)
  * `style:` (styling sheets, content, timeline edits)
  * `test:` (automated route/assert test additions)
  * `docs:` (markdown README, GEMINI instruction updates)
  * `chore:` (dependency or task updates)
* **Surgical Commits**: Modify only the specific files required for the task. Avoid unnecessary refactoring or formatting of unrelated code.
* **No Spontaneous Staging**: Never run global staging commands like `git add .` or `git add -A`. Explicitly stage changed assets (e.g., `git add static/js/app.js`).
* **Deployment Sync**: Verify Vercel routing (`vercel.json`) remains functional after making route modifications in `main.py`.

### 5. Namecheap & Vercel Domain Administration
* **ICANN Alerts**: If the domain displays an `ALERT: VERIFY CONTACTS` in Namecheap, it requires clicking "VERIFY CONTACTS" to resend the validation email and verifying it via the registrar inbox (`sambhadale@gmail.com`). This is critical because failure to verify domain contacts suspends DNS.
* **DNS Records**: Standard advanced DNS maps `@` (A record) to `76.76.21.21` and `www` (CNAME) to `cname.vercel-dns.com.`.
