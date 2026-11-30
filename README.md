# Sundarasamy R — Full Stack & AI Developer Portfolio

A modern, interactive full-stack portfolio built with **React 19**, **Vite**, **Framer Motion**, **Express 5**, **MongoDB**, **Docker**, **Nginx Load Balancing**, and **GitHub Actions CI/CD**.

---

## Screenshots

### 1. Standalone Landing Page (`/`)
Warm studio spotlight, 3D mouse-tracked portrait cutout, and direct routing into the portfolio or contact section.

![Landing Page](docs/screenshots/landing-page.png)

### 2. Portfolio Main Page (`/portfolio`)
Scroll-driven 121-frame portrait background (`ezgif-frame-000`–`120`), 3D mouse-tilt Hero, and `#01`–`#04` engineering pillars.

![Portfolio Main Page](docs/screenshots/main-portfolio.png)

### 3. Featured Projects Showcase
Wheel-snapped right-to-left card transitions, Figma-style blueprint cursors & selection frames, glowing card numbers, and a scrollable project detail modal.

![Featured Projects Showcase](docs/screenshots/projects-showcase.png)

---

## Key Features

- **Chasing Squares Preloader (`Preloader.jsx`)**: 9.5-second animated splash loader with `000%`–`100%` progress bar.
- **Standalone Landing Page & Reload Guard (`App.jsx`, `LandingPage.jsx`)**:
  - `/` renders the standalone Landing Page; browser reloads (`F5` / Refresh) always play the preloader and return to `/`.
  - **View Portfolio** opens `/portfolio`; **Contact Me** navigates to `/portfolio` and scrolls directly to `#contact`.
- **Scroll-Driven Canvas Background (`useScrollAnimation.js`)**: High-DPI canvas scrubbing through 121 frames (`ezgif-frame-000.jpg`–`120.jpg`) with smooth linear interpolation.
- **3D Skill Orbit Carousel (`SkillOrbitCarousel.jsx`)**: Interactive rotating 3D orbit featuring 14 core skills: `HTML5`, `CSS3`, `JavaScript`, `React`, `Node.js`, `Express.js`, `Python`, `MongoDB`, `Firebase`, `Git`, `GitHub`, `Figma`, `VS Code`, `Docker`.
- **Interactive Projects & All Projects Archive (`Projects.jsx`, `ProjectModal.jsx`, `AllProjects.jsx`)**:
  - One-by-one wheel-snapping cards, Prev/Next controls, clickable indicator dots, and blueprint multiplayer cursors.
  - Scrollable project detail modal with pinned **OPEN LIVE DEMO** and **VIEW SOURCE** buttons.
- **Dual-Orbit Contact Hub & Liquid Form (`Contact.jsx`, `ContactForm.jsx`)**:
  - Clockwise inner ring (`Email`, `Contact`, `Location`), counter-clockwise outer ring (`GitHub`, `Instagram`, `LinkedIn`, `HackerRank`), liquid glass form, and automatic **Gmail SMTP notifications** (`nodemailer`).
- **Editorial Dot-Matrix Footer (`Footer.jsx`)**: 4-column monospace directory with an animated halftone `SUNDARASAMY R` wordmark.
- **Production DevOps & Security**:
  - **Nginx `least_conn` Load Balancing** across 2 Express API replicas (`server-1`, `server-2`) with passive health checks and automatic failover.
  - **Constant-time `adminAuth`** (`crypto.timingSafeEqual`), input validation, rate limiting, and field allowlisting.
  - **GitHub Actions CI/CD** (`oxlint`, `vite build`, server syntax check, Docker Buildx verification).
  - **Postman Collection** (`postman/AI_Portfolio.postman_collection.json`) for testing all endpoints.

---

## Portfolio Projects

| # | Project Name | Category | Key Technologies |
| - | --- | --- | --- |
| 01 | **MediTrack AI** | AI / Healthcare | React, TypeScript, Node.js, Express.js, MongoDB, AI, Tailwind CSS |
| 02 | **LocalGrocery** | Full Stack / E-Commerce | React, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase Auth |
| 03 | **StyleHub** | E-Commerce / Full Stack | React, JavaScript, CSS, Firebase Auth, Firebase, Node.js, Express.js |
| 04 | **ConnectHub** | Full Stack / Social Media | React, JavaScript, Node.js, Express.js, MongoDB, CSS |
| 05 | **VoiceAssistant** | AI / Machine Learning | Python, Machine Learning, TF-IDF, LinearSVC, SpeechRecognition, pyttsx3, Gemini API |
| 06 | **QR GlowForge** | Web Development / Utility Tool | React, JavaScript, HTML5, CSS3, QRCode.js, Vite |
| 07 | **Pro-Calculator** | Web Development / Utility Tool | HTML5, CSS3, JavaScript, Vite |

---

## Project Structure

```text
Protfolio/
├── .github/workflows/ci-cd.yml            # GitHub Actions CI/CD pipeline
├── docker-compose.yml                     # MongoDB + server-1 + server-2 + Nginx LB client
├── docs/screenshots/                      # README preview screenshots
├── postman/AI_Portfolio.postman_collection.json
├── client/                                # React 19 + Vite frontend
│   ├── Dockerfile
│   ├── nginx.conf                         # Nginx least_conn upstream load balancer
│   ├── public/favicon.svg                 # Custom R.S brand icon
│   └── src/
│       ├── components/                    # LandingPage, Hero, About, Skills, Projects, Contact, Footer, Preloader
│       ├── hooks/                         # useProjects, useSkills, useContact, useScrollAnimation
│       └── pages/                         # Home (/portfolio), AllProjects (/projects)
└── server/                                # Express 5 + Mongoose backend
    ├── Dockerfile
    ├── .env.example
    ├── controllers/                       # projectController, messageController, CRUD controllers
    ├── middleware/                        # adminAuth.js, errorMiddleware.js
    ├── models/                            # Project, Skill, Achievement, Education, Internship, Message
    ├── routes/                            # /api/projects, /api/skills, /api/messages, etc.
    └── utils/                             # mailer.js (Gmail SMTP), crudController.js
```

---

## Getting Started

### 1. Local Development

**Backend (`server/`):**
```bash
cd server
cp .env.example .env   # Configure MONGODB_URI, ADMIN_API_KEY, GMAIL_USER, GMAIL_APP_PASSWORD
npm install
npm run dev
```

**Frontend (`client/`):**
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`.

### 2. Docker & Load-Balanced Stack
```bash
docker compose up --build
```
- **Frontend + Nginx Load Balancer:** `http://localhost:3000`
- **Load-Balanced API Health:** `http://localhost:3000/api/health` (balances across `server-1` & `server-2`)
- **Direct API Instances:** `http://localhost:5000` & `http://localhost:5002`

### 3. API Testing with Postman
Import [AI_Portfolio.postman_collection.json](postman/AI_Portfolio.postman_collection.json) into Postman and set `{{baseUrl}}` and `{{adminKey}}`.

---

## Author

**Sundarasamy R** — Full Stack & AI Developer  
- GitHub: [@sundarasamy2005-bit](https://github.com/sundarasamy2005-bit)  
- Email: `sundarasamy2005@gmail.com`
