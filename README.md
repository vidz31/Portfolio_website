# Vidhi K. Trivedi | Premium Interactive Portfolio

A world-class, premium, and highly animated developer portfolio built for **Vidhi K. Trivedi**—AI/ML Engineer, Data Science Engineer, and Full Stack Developer. It features a futuristic dark cosmos theme with glassmorphism overlays, 3D particle systems, a custom command palette, and an interactive recruiter assistant chatbot.

Live repository structure and codebase are optimized for production performance, responsive UI layout alignment, and advanced user interactions.

---

## 🚀 Key Features

*   **3D Particle Constellations:** Beautiful background particle systems rendered with React Three Fiber (`R3F`) and `@react-three/drei` that float and rotate in 3D space.
*   **Lenis Smooth Scrolling:** High-performance, physics-based smooth scrolling across all sections.
*   **Framer Motion Interactions:** Dynamic custom cursor trailing, spring-based magnetic CTA buttons, section entries fade-ins, and glass case-study modal transitions.
*   **Recruiter AI Chatbot:** Floating interactive chat helper with a built-in search matching database to answer recruiters' questions on Vidhi's education, CGPA, skills, projects, and contact info.
*   **Ctrl+K Command Palette:** Fully keyboard-accessible navigation menu to jump to sections, change theme highlight accents (Blue, Violet, Emerald), download the resume, or toggle chat.
*   **Data Analytics Dashboards:**
    *   **Recharts Skill Radar:** Visualizing balance across ML modeling, backend engineering, data science, databases, and client UI designs.
    *   **Recharts LeetCode Donut:** Graphing easy/medium/hard DSA problem-solving statistics (300+ solved).
*   **Interactive GitHub Contribution Simulator:** Beautifully rendered commits grid showing coding activity, calendar weeks, active streaks, and top repository languages.
*   **Safe Contact Interface:** Secured react-hook-form + zod message terminal that validates input and celebrates message dispatches with full-screen confetti bursts.

---

## 🛠️ Tech Stack

*   **Frontend Library:** React 19
*   **Build Bundler:** Vite 5 + TypeScript
*   **Styles Engine:** Tailwind CSS v4 + Autoprefixer + PostCSS
*   **3D Renderers:** Three.js + React Three Fiber + React Three Drei
*   **Physics Scroll:** Lenis Smooth Scroll
*   **Motion Framework:** Framer Motion
*   **Forms & Validation:** React Hook Form + Zod
*   **Data Viz Charts:** Recharts
*   **Success Animation:** Canvas Confetti

---

## 📂 Project Structure

```text
src/
├── assets/             # Vector icons and profile assets
├── components/         # Global interactive components
│   ├── ui/             # Reusable design primitives (e.g. Magnetic buttons wrapper)
│   ├── Background3D.tsx# R3F particle scene overlaying neon grid
│   ├── CustomCursor.tsx# trailing custom cursor with lock-on behavior
│   ├── Navbar.tsx      # floating header with menu controls
│   ├── CommandPalette.tsx # Ctrl+K command menu
│   └── AIChatbot.tsx   # recruiter-focused knowledge database chatbot
├── hooks/              # Custom hooks (mouse coordinates, scroll directions)
├── sections/           # High-fidelity sections
│   ├── Hero.tsx        # Title block with typewriter, CTAs, links
│   ├── About.tsx       # Bio, Stats cards, Timeline, Radar expertise
│   ├── Skills.tsx      # Interactive skill stack filters
│   ├── Projects.tsx    # Immersive case studies with details overlay modal
│   ├── Experience.tsx  # Work timeline (coordinator, intern roles)
│   ├── Achievements.tsx# Certifications and LeetCode stats donut
│   ├── GithubStats.tsx # Simulated commit graph, streak counters, lang meters
│   └── Contact.tsx     # Validated form with canvas-confetti burst
├── state/              # Global state using Zustand stores
├── utils/              # Class merging utilities
├── App.tsx             # Lenis scrolling, boot loader loader screen
└── main.tsx            # App root
```

---

## 💻 Local Development Setup

Follow these steps to run the portfolio on your local machine:

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/vidz31/portfolio.git
    cd portfolio
    ```

2.  **Install Node Modules:**
    Make sure you have Node.js installed (v18+ recommended).
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    Open your browser and navigate to the address displayed in the terminal (usually `http://localhost:5173`).

4.  **Validate Production Compilation:**
    Build the optimized bundle locally to verify compile status:
    ```bash
    npm run build
    ```
    Output files will be generated inside the `dist/` directory.

---

## ☁️ Vercel Deployment Guide

Deploying this React-Vite project to Vercel is extremely straightforward:

### Method 1: Vercel Dashboard (Recommended)
1.  Push your code to a GitHub repository (e.g., `github.com/vidz31/portfolio`).
2.  Login to [Vercel](https://vercel.com) and click **Add New** -> **Project**.
3.  Import your repository.
4.  Vercel will automatically detect **Vite** as the framework.
5.  Keep default Build Settings:
    *   **Build Command:** `npm run build` (runs `tsc -b && vite build`)
    *   **Output Directory:** `dist`
    *   **Install Command:** `npm install`
6.  Click **Deploy**. Your site will be online in under a minute!

### Method 2: Vercel CLI
If you prefer terminal-based deployment:
1.  Install Vercel CLI globally:
    ```bash
    npm install -g vercel
    ```
2.  Run the login command:
    ```bash
    vercel login
    ```
3.  Deploy directly from the root workspace:
    ```bash
    vercel
    ```
4.  For final production release:
    ```bash
    vercel --prod
    ```
