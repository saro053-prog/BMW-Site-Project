# BMW Next-Generation Digital Automotive Platform

A full-stack luxury automotive showcase and concierge platform built with **React 19 + Vite + Tailwind CSS v4 + Three.js** on the frontend, **Python FastAPI** on the backend, and **SQLite (WAL Mode)** for persistent storage.

---

## Key Features

- **Cinematic 3D & Video Hero:** Interactive Three.js WebGL car canvas paired with a 6-scene BMW M-Performance video showcase.
- **8-Scene Engineering Story & Specifications:** Interactive coordinate hotspots (`EngineeringStory`) and technical telemetry tabs (`Powertrain`, `Aerodynamics`, `Chassis`, `Cockpit`).
- **BMW M Power Track & Theater Mode:** 720p HD upright track reel with single-stream audio Cinema Theater modal.
- **Interactive Range Center (BMW i):** Real-time WLTP driving range predictor calculating aerodynamic speed, ambient temperature, and A/C load penalties.
- **360° Bespoke Studio & Exact Spec Reservations:** Customize exterior paint, forged wheels, and M Carbon packages and submit directly to SQLite (`exact_spec_reservations`).
- **34-Vehicle Catalogue & Test Drive Concierge:** Search, filter, compare vehicles, and book slot-validated Test Drives (`test_drive_bookings`).
- **Experience Ateliers & Direct Area Email Messaging:** Locate dealerships (Madurai, Chennai, Coimbatore, Munich, London, Paris) and send inquiries directly to each area's concierge email (`dealer_inquiries`).
- **No-Code Admin CMS & Visitor Entry/Exit Analytics (`Ctrl + Shift + A`):**
  - Passcode-protected Staff Console (`admin123`) to approve/reject bookings, add/edit/delete vehicles, adjust prices, upload car/showroom photos directly (`public/images/uploads/`), reply to area messages, and inspect zero-lag visitor entry/exit logs (`visitor_logs`).

---

## Project Structure

```text
BMW Site Project/
├── public/
│   ├── images/                   # Vehicle photos, dealership architecture & admin uploads
│   └── videos/                   # Hero reels & 720p HD M-Power track videos
├── src/
│   ├── components/
│   │   ├── catalogue/            # 34-vehicle fleet browser, cards & detail modals
│   │   ├── common/               # Preloader, ErrorBoundary, SmoothScroll (Lenis), Emblem
│   │   ├── comparison/           # Side-by-side vehicle comparison modal
│   │   ├── concierge/            # TestDriveModal & DealerLocator (Area Email Messaging)
│   │   ├── configurator/         # 360° InteractiveStudio & ExactSpecModal
│   │   ├── database/             # AdminLoginModal & DatabaseModal (No-Code CMS)
│   │   ├── gallery/              # Cinematic video & photo gallery
│   │   ├── hero/                 # HeroCinematic3D & BmwCar3D (Three.js WebGL)
│   │   ├── layout/               # Navbar & Footer
│   │   ├── showcases/            # MPerformanceShowcase & ElectricMobilityShowcase
│   │   └── storytelling/         # EngineeringStory & VehicleSpecificationsShowcase
│   ├── context/                  # ComparisonContext
│   ├── data/                     # Seed data (vehiclesData, dealersData, engineeringScenes)
│   ├── hooks/                    # useLiveCatalogData (cached live SQLite sync)
│   └── utils/                    # soundEngine (Web Audio API) & analyticsTracker
├── server/
│   ├── main.py                   # Primary Python FastAPI REST server (Port 3001)
│   ├── server.js & db.js         # Optional Node/Bun fallback backend
│   └── data/bmw_luxury.sqlite    # Persistent SQLite database (WAL mode)
├── requirements.txt              # Python dependencies (FastAPI, Uvicorn, python-multipart)
├── package.json                  # Frontend dependencies & scripts
├── vite.config.js                # Vite bundler & /api reverse proxy (Port 5173 -> 3001)
└── start_standalone.js           # Unified launcher for Python Backend + React Frontend
```

---

## How to Clone & Run Locally

### Prerequisites
- **Node.js** (v18+) or **Bun**
- **Python 3.10+**

### 1. Clone the Repository
```bash
git clone https://github.com/saro053-prog/BMW-Site-Project.git
cd BMW-Site-Project
```

### 2. Install Frontend & Backend Dependencies
```bash
# Install JavaScript / React dependencies
npm install
# (or: bun install)

# Install Python FastAPI dependencies
pip install -r requirements.txt
```

### 3. Run the Full-Stack Application (Single Command)
```bash
node start_standalone.js
# (or: bun run start)
```
This automatically frees ports `3001` & `5173`, starts the **Python FastAPI Backend** (`http://localhost:3001`), starts the **React + Vite Frontend** (`http://localhost:5173`), and opens the website in your browser.

### 4. Access Points
- **Website UI:** `http://localhost:5173/`
- **Backend Health Check:** `http://localhost:3001/api/health`
- **FastAPI Interactive Swagger Docs:** `http://localhost:3001/docs`
- **Staff Admin CMS Portal:** Press `Ctrl + Shift + A` (or click Staff Portal in footer) — Passcode: `admin123`
