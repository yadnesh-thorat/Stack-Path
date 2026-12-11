# StackPath

<p align="center">
  <img src="./public/logo.png" alt="StackPath Logo" width="80" height="80" />
</p>

**StackPath** is an interactive visual DSA, SQL, Git, JavaScript/React, and Technical Interview Prep studio built with React, TypeScript, and Vite. Designed with a clean, responsive Light/Dark interface, it combines step-by-step algorithm execution visualizers, multi-case coding practice, structured prerequisite theory & cheat sheets, and mock interview tooling in one unified workspace.

---

## Key Features

- **8 Dedicated Learning Tracks** with clean URL routing (`/python`, `/java`, `/sql`, `/git`, `/js`, `/os`, `/ds`, `/interview`):
  - **Python** — Basic-to-Advanced Concepts + 109-question 30-Day DSA Lab (Arrays, Strings, Recursion, Linked Lists, Stacks/Queues, Trees, Graphs, DP, Tries, Heaps)
  - **Java** — Java Concepts, OOP Interview Questions & full 109 DSA implementations
  - **SQL** — 131 interactive SQL queries covering Joins, Window Functions, CTEs, Aggregations, Subqueries, and production database patterns
  - **JS / React** — 100 JavaScript, TypeScript & React concepts + 109 JS Coding Practice problems
  - **Git & GitHub** — 50 animated Git workflow & branching/rebasing scenarios
  - **OS & Classic Coding** — Operating Systems fundamentals & classic interview coding problems
  - **DS & QA** — Data Science, Data Analysis & Automation Testing tracks
  - **Interview Prep** — 150 questions across System Design, REST vs GraphQL, CN/OS/Networking, Behavioral, and Managerial rounds
- **Visual Demo & Multi-Case Practice**
  - **Visual Demo**: Step-by-step variable & data-structure trace player (`Play`, `Pause`, step forward/back, speed control)
  - **Test Cases Practice**: Interactive **Try & Run** editor with 3 verified test cases per problem
- **How to Think & Prerequisites**: Every question surfaces pattern intuition, complexity (`O(...)` time/space), and clickable prerequisite theory badges
- **Theory & Cheat Sheets**: Structured reference notes, runnable syntax examples, and quick-reference cheat sheets
- **Mock Interview Timer & Random Picker**: Built-in `25:00` countdown timer pill and random question selector for timed practice
- **AI Doubt Helper**: One-click button to send the current problem or concept for deeper refinement or edge-case exploration
- **Global Search (`Ctrl+K`)**: Instant keyboard-accessible search across all tracks, problems, and theory topics
- **Resizable Split Panes**: Drag panel dividers with the mouse to customize workspace layout proportions
- **SEO & Production Ready**: Per-route `<title>`, `<meta description>`, canonical URLs, Open Graph / Twitter cards, `robots.txt`, `sitemap.xml` (684 URLs), and JSON-LD structured data (`WebSite`, `LearningResource`, `BreadcrumbList`)

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS + custom Light/Dark theme tokens
- **Icons**: Lucide React
- **Deployment**: Vercel (`vercel.json` SPA rewrites)

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
npm install
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Deployment (Vercel)

This project includes [`vercel.json`](./vercel.json) configured for client-side SPA routing across all track URLs (`/python`, `/java`, `/sql`, `/git`, `/js`, `/os`, `/ds`, `/interview`).

1. Push this directory to your GitHub repository.
2. Import the repository in Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Deploy.

---

## Project Structure

```text
python-dsa-app/
├── public/
│   ├── logo.png          # StackPath brand icon & favicon
│   ├── robots.txt        # Crawler rules
│   └── sitemap.xml       # Sitemap across all tracks and problems
├── src/
│   ├── components/       # UI components (navbar, sidebars, visualizers, timer, search)
│   ├── data/             # Track datasets (DSA, SQL, Git, JS/React, OS, DS, Interview)
│   ├── utils/            # Helpers (SEO metadata, routing, execution)
│   ├── App.tsx           # Main application workspace
│   └── main.tsx          # Entry point
├── index.html            # Base HTML with SEO, OG/Twitter tags & JSON-LD
├── package.json
├── vercel.json           # Vercel SPA routing config
└── vite.config.ts        # Vite config & chunk splitting
```

---

## License

For personal interview preparation and educational use.
