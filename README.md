# MathExplorer — Primary 2 Interactive Mathematics Learning Module

An interactive web-based mathematics learning application designed for Primary 2 students (ages 7–8). Built with React, TypeScript, and Express, it covers three core topics through hands-on simulations, guided challenges, and self-grading quizzes.

## Topics Covered

1. **Numbers & Place Value** — Hundreds, tens, and ones with interactive base-ten blocks
2. **Addition & Subtraction** — Visual regrouping (carrying/borrowing) with block diagrams and number lines
3. **Multiplication & Division** — Repeated addition (build equal groups) and equal sharing

Each topic includes:
- An introductory overview with learning objectives
- A multi-step interactive simulation with guided challenges
- A 10-question quiz (multiple-choice, fill-in-the-blank, and numeric) with explanatory feedback

## Tech Stack

| Layer    | Technology                                      |
|----------|------------------------------------------------|
| Frontend | React 19, TypeScript, Vite                     |
| Styling  | Tailwind CSS v4                                |
| Animation| Framer Motion                                  |
| Icons    | Lucide React                                   |
| Routing  | React Router DOM v7                            |
| Backend  | Node.js, Express, TypeScript                   |
| Runner   | tsx (TypeScript execution without compilation)  |

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

## Quick Start

```bash
# 1. Clone or download the project
cd math-learning-module

# 2. Install dependencies for both frontend and backend
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 3. Start both servers (uses the provided script)
chmod +x start.sh
./start.sh
```

The app will be available at **http://localhost:5173**.

### Manual Start (two terminals)

**Terminal 1 — Backend API (port 3001):**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd frontend
npm run dev
```

The Vite dev server proxies `/api` requests to the backend automatically.

## Project Structure

```
math-learning-module/
├── vercel.json                     # Vercel deployment config
├── package.json                    # Root deps for serverless function
├── tsconfig.json                   # Root TS config
├── .gitignore
├── start.sh                        # Launch script (local dev)
├── api/
│   └── index.ts                    # Serverless Express function
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── server.ts               # Express API server
│       └── data/
│           ├── topics.ts           # Topic definitions & metadata
│           └── questions.ts        # 30-question bank with explanations
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx                 # Route definitions
        ├── index.css               # Tailwind + custom animations
        ├── data/
        │   └── topics.ts           # Client-side topic & question data
        ├── hooks/
        │   └── useProgress.ts      # localStorage progress persistence
        ├── components/
        │   ├── Layout.tsx          # App shell with header & transitions
        │   ├── ProgressBar.tsx     # Reusable animated progress bar
        │   └── TopicCard.tsx       # Dashboard module card
        ├── pages/
        │   ├── Dashboard.tsx       # Home: stats + module grid
        │   ├── ModuleIntro.tsx     # Topic overview & objectives
        │   ├── SimulationPage.tsx  # Simulation router
        │   └── QuizPage.tsx        # Full quiz with results & review
        └── simulations/
            ├── PlaceValueSim.tsx   # Base-ten blocks workspace
            ├── AddSubSim.tsx       # Addition/subtraction with regrouping
            └── MulDivSim.tsx       # Multiplication & division groups
```

## API Endpoints

| Method | Endpoint                        | Description                        |
|--------|--------------------------------|------------------------------------|
| GET    | `/api/health`                  | Health check                       |
| GET    | `/api/topics`                  | List all topics                    |
| GET    | `/api/topics/:topicId`         | Single topic detail                |
| GET    | `/api/topics/:topicId/questions`| Questions (answers stripped)       |
| POST   | `/api/quiz/submit`             | Submit answers, get scored results |

## Key Features

- **Interactive Simulations** — not static mockups. Students manipulate SVG blocks, adjust group sizes, and see real-time visual feedback.
- **Auto-regrouping** — in the Place Value simulation, adding 10 ones automatically converts to 1 ten; 10 tens become 1 hundred.
- **Guided Challenges** — each simulation walks through 4 progressively harder challenges with hints and success feedback.
- **Comprehensive Quizzes** — 10 questions per topic with difficulty indicators, detailed explanations, and animated results.
- **Progress Tracking** — localStorage persists simulation completion, quiz scores, and attempt counts across browser sessions.
- **Responsive Design** — works on desktop and tablet screens.
- **Accessible Typography** — uses Nunito font at readable sizes with high-contrast colour schemes.

## Deploy to Vercel

The project is pre-configured for Vercel. The frontend builds as static files and the backend runs as a serverless function under `/api`.

### Step 1 — Push to GitHub

```bash
cd math-learning-module
git init
git add .
git commit -m "Initial commit — MathExplorer Primary 2 learning module"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/math-learning-module.git
git push -u origin main
```

### Step 2 — Import into Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository** and select your `math-learning-module` repo
3. Vercel auto-detects `vercel.json` — no manual settings needed
4. Click **Deploy**

That's it. Vercel will:
- Run `npm install` at the root (installs Express + cors for the serverless function)
- Run `cd frontend && npm install && npm run build` (builds the React app)
- Serve `frontend/dist/` as static files
- Deploy `api/index.ts` as a serverless function handling all `/api/*` routes

### Step 3 — Verify

Once deployed, your app is live at `https://your-project.vercel.app`. Test:
- Dashboard loads at `/`
- API works at `/api/health`
- Client-side routes (`/module/place-value`, `/quiz/place-value`) work with no 404

### How It Works

```
vercel.json rewrites:
  /api/*  →  api/index.ts  (serverless function — Express app)
  /*      →  /index.html   (SPA client-side routing)
```

| File                | Purpose                                          |
|---------------------|--------------------------------------------------|
| `vercel.json`       | Build command, output dir, URL rewrites           |
| `api/index.ts`      | Express app exported as default (Vercel convention)|
| `package.json`      | Root deps (express, cors) for serverless function |
| `tsconfig.json`     | TypeScript config covering `api/` and `backend/`  |

### Redeployment

Every push to `main` triggers an automatic redeploy. For preview deployments, push to any other branch — Vercel gives each branch its own URL.

### Custom Domain (Optional)

In Vercel dashboard → Settings → Domains, add your custom domain and follow the DNS instructions.

## Production Build (self-hosted)

```bash
cd frontend
npm run build
# Output: frontend/dist/
```

Serve the `dist` folder with any static file server and point API calls to the backend on port 3001.

## Curriculum Note

This module teaches selected Primary 2 mathematics concepts following Singapore's Concrete–Pictorial–Abstract (CPA) approach. It is designed as a supplementary learning tool and does not represent the full AEIS examination syllabus.

## License

Educational prototype — not for commercial distribution.
