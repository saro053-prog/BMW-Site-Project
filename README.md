# BMW Next-Generation Digital Automotive Platform
### 100% Standalone • Zero External Dependencies • Production-Ready

---

## 🏛️ Project Architecture

```text
BMW Site Project/
├── src/                                  # Frontend React 19 source code
│   ├── components/
│   │   ├── catalogue/                    # Fleet browser & vehicle modal
│   │   ├── common/                       # BMW Bavarian emblem, image & smooth scroll
│   │   ├── comparison/                   # Side-by-side vehicle comparison engine
│   │   ├── concierge/                    # Dealer locator & test drive booking modal
│   │   ├── configurator/                 # 360 Interactive Bespoke Design Studio
│   │   ├── database/                     # Staff Portal gatekeeper & SQLite DB console
│   │   ├── gallery/                      # High-resolution media showcase
│   │   ├── hero/                         # Dual-buffer 6-scene 1080p video crossfader
│   │   ├── layout/                       # Sticky luxury navbar & footer with Munich clock
│   │   ├── showcases/                    # M Performance & BMW i Electric showcases
│   │   └── storytelling/                 # Engineering story & interactive telemetry
│   ├── context/                          # ComparisonContext & custom hooks
│   ├── data/                             # Verified fleet data, dealers (Madurai HQ), gallery
│   └── utils/                            # Web Audio API exhaust procedural sound engine
├── server/                               # Backend REST API Server
│   ├── db.js                             # Persistent SQLite connection & auto-migrations
│   ├── server.js                         # Native HTTP server & REST endpoints
│   ├── view_db.js                        # CLI tool to inspect SQLite database
│   └── data/
│       └── bmw_luxury.sqlite             # ACID persistent SQLite database
├── public/                               # Static assets (1080p videos, posters, textures)
│   ├── images/                           # Vehicle and studio hero photography
│   ├── textures/                         # Earth 3D mapping textures
│   └── videos/                           # Cinematic automotive MP4 clips
├── .env                                  # Local self-contained environment configuration
├── .env.example                          # Configuration template
├── package.json                          # Dependencies & NPM/Bun scripts
├── vite.config.js                        # Vite bundler & reverse proxy configuration
├── START_BMW_PROJECT.bat                 # 1-Click Windows desktop launcher
├── start_standalone.js                   # Unified runner for Frontend + Backend
├── BMW_Project_Master_Submission_Guide.html # Full architectural & interview documentation
└── BMW_Project_Master_Submission_Guide.pdf  # Print-ready Master Guide PDF (1.35 MB)
```

---

## 🚀 Quick Start (Running the Standalone Project)

### Option 1: 1-Click Launch (Windows)
Double-click `START_BMW_PROJECT.bat` in this folder. It automatically starts both the backend and frontend.

### Option 2: Command Line (Bun or Node.js)
```bash
# Start both Backend API and Frontend Dev Server together:
bun run start
# OR with npm:
npm start

# Access the site in your browser:
# Frontend UI: http://localhost:5173
# Backend API: http://localhost:3001/api/health
```

### Option 3: Running Separately
```bash
# Terminal 1 - Start Backend API Server:
bun run server

# Terminal 2 - Start Frontend Dev Server:
bun run dev
```

---

## 🔒 100% Independence & Self-Contained Design

* **Zero External Dependencies:** No external cloud databases, no remote API connections, no Docker, no external services required.
* **Persistent SQLite Database:** Fully encapsulated inside `server/data/bmw_luxury.sqlite`.
* **Isolated Networking:** The frontend reverse-proxies `/api` strictly to its own local backend at `http://127.0.0.1:3001`.
* **Zero Cross-Talk:** Running other projects on localhost will never conflict or cross-talk with this project.
* **Fully Portable:** Simply copy this entire `BMW Site Project` folder to any other laptop or PC, run `bun install` (or `npm install`), and it will work out of the box!

---

## 📊 Database CLI Inspection

You can inspect the entire SQLite database directly in your terminal at any time:
```bash
bun run view-db
# or
node server/view_db.js
```

### Staff Portal Passcode
To open the protected administration modal on the website:
* Click the discreet **Lock icon** ("Staff Portal") in the footer, or press `Ctrl + Shift + A`.
* Passcode: `admin123`
