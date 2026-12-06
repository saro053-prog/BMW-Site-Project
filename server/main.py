import os
import sys
import json
import random
import re
import time
import shutil
import sqlite3
from contextlib import asynccontextmanager
from typing import Optional, List, Dict, Any
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, Request, HTTPException, status, Query, Path as FPath, UploadFile, File, Form
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
UPLOADS_DIR = PROJECT_ROOT / "public" / "images" / "uploads"
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "bmw_luxury.sqlite"
VEHICLES_JSON_PATH = DATA_DIR / "vehicles.json"
DEALERS_JSON_PATH = DATA_DIR / "dealers.json"

PORT = int(os.environ.get("PORT", 3001))

def get_db():
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL;")
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn

def init_database():
    """Verify and initialize database tables matching server/db.js schema"""
    conn = get_db()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role TEXT DEFAULT 'client',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS car_models (
            id TEXT PRIMARY KEY,
            model_name TEXT NOT NULL,
            model_code TEXT,
            series TEXT NOT NULL,
            category TEXT NOT NULL,
            tagline TEXT,
            price TEXT NOT NULL,
            price_note TEXT,
            powertrain TEXT,
            drivetrain TEXT,
            power_hp INTEGER,
            torque_nm INTEGER,
            acceleration TEXT,
            top_speed TEXT,
            is_electric INTEGER DEFAULT 0,
            is_m INTEGER DEFAULT 0,
            badge TEXT,
            hero_image TEXT,
            interior_image TEXT,
            features_json TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS dealerships (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            city TEXT NOT NULL,
            address TEXT NOT NULL,
            phone TEXT,
            email TEXT,
            type TEXT,
            hours TEXT,
            image TEXT,
            features_json TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS test_drive_bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_code TEXT UNIQUE NOT NULL,
            car_model_id TEXT NOT NULL,
            car_name TEXT NOT NULL,
            dealership_id TEXT NOT NULL,
            dealership_name TEXT NOT NULL,
            dealership_city TEXT,
            customer_first_name TEXT NOT NULL,
            customer_last_name TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            customer_phone TEXT NOT NULL,
            preferred_date TEXT NOT NULL,
            time_slot TEXT NOT NULL,
            has_license INTEGER DEFAULT 1,
            status TEXT DEFAULT 'PENDING',
            configured_paint_name TEXT,
            configured_paint_hex TEXT,
            configured_wheels TEXT,
            configured_interior TEXT,
            delivery_target_date TEXT,
            delivery_type TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("PRAGMA table_info(test_drive_bookings)")
    existing_cols = [row["name"] for row in cur.fetchall()]
    migration_cols = [
        ("dealership_city", "TEXT"),
        ("configured_paint_name", "TEXT"),
        ("configured_paint_hex", "TEXT"),
        ("configured_wheels", "TEXT"),
        ("configured_interior", "TEXT"),
        ("delivery_target_date", "TEXT"),
        ("delivery_type", "TEXT")
    ]
    for col_name, col_type in migration_cols:
        if col_name not in existing_cols:
            try:
                cur.execute(f"ALTER TABLE test_drive_bookings ADD COLUMN {col_name} {col_type};")
            except Exception as e:
                print(f"[DB MIGRATION] Column {col_name} check: {e}")

    cur.execute("""
        CREATE TABLE IF NOT EXISTS studio_configurations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            spec_code TEXT UNIQUE NOT NULL,
            model_name TEXT NOT NULL,
            paint_name TEXT NOT NULL,
            paint_hex TEXT NOT NULL,
            paint_family TEXT,
            wheel_name TEXT NOT NULL,
            wheel_finish TEXT,
            wheel_diameter TEXT,
            interior_trim TEXT,
            power_hp INTEGER,
            acceleration TEXT,
            base_msrp TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            interest_category TEXT DEFAULT 'All BMW Luxury & M Power',
            subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS exact_spec_reservations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            reservation_code TEXT UNIQUE NOT NULL,
            model_id TEXT NOT NULL,
            model_name TEXT NOT NULL,
            customer_first_name TEXT NOT NULL,
            customer_last_name TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            customer_phone TEXT NOT NULL,
            dealership_id TEXT,
            dealership_name TEXT,
            dealership_city TEXT,
            selected_paint_name TEXT NOT NULL,
            selected_paint_hex TEXT NOT NULL,
            selected_wheel_name TEXT NOT NULL,
            selected_wheel_finish TEXT,
            selected_interior TEXT NOT NULL,
            optional_packages TEXT,
            custom_notes TEXT,
            estimated_delivery TEXT,
            total_price TEXT NOT NULL,
            status TEXT DEFAULT 'PENDING',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME
        );
    """)

    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_spec_code ON exact_spec_reservations(reservation_code);")
    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_spec_status ON exact_spec_reservations(status);")

    cur.execute("""
        CREATE TABLE IF NOT EXISTS dealer_inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            inquiry_code TEXT UNIQUE NOT NULL,
            dealership_id TEXT NOT NULL,
            dealership_name TEXT NOT NULL,
            dealership_city TEXT,
            dealership_email TEXT NOT NULL,
            customer_name TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            customer_phone TEXT,
            subject TEXT,
            message TEXT NOT NULL,
            status TEXT DEFAULT 'NEW',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_inq_status ON dealer_inquiries(status);")

    cur.execute("""
        CREATE TABLE IF NOT EXISTS user_analytics_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            event_type TEXT NOT NULL,
            section_id TEXT,
            element_label TEXT,
            scroll_depth INTEGER DEFAULT 0,
            duration_sec INTEGER DEFAULT 0,
            metadata_json TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_ana_session ON user_analytics_events(session_id);")
    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_ana_type ON user_analytics_events(event_type);")

    cur.execute("""
        CREATE TABLE IF NOT EXISTS visitor_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            visit_token TEXT UNIQUE NOT NULL,
            entered_at TEXT NOT NULL,
            exited_at TEXT,
            duration_sec INTEGER DEFAULT 0,
            exit_section TEXT DEFAULT 'Currently Browsing',
            status TEXT DEFAULT 'ACTIVE',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_py_vis_token ON visitor_logs(visit_token);")

    conn.commit()
    conn.close()
    print("[PYTHON DATABASE] Schema verified and all tables confirmed.")

def seed_database():
    """Seed vehicles and dealerships if table is empty"""
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT COUNT(*) as count FROM car_models")
    car_count = cur.fetchone()["count"]
    if car_count == 0 and VEHICLES_JSON_PATH.exists():
        try:
            with open(VEHICLES_JSON_PATH, "r", encoding="utf-8") as f:
                vehicles = json.load(f)
            for v in vehicles:
                cur.execute("""
                    INSERT OR REPLACE INTO car_models (
                        id, model_name, model_code, series, category, tagline, price, price_note,
                        powertrain, drivetrain, power_hp, torque_nm, acceleration, top_speed,
                        is_electric, is_m, badge, hero_image, interior_image, features_json
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    v.get("id"),
                    v.get("name"),
                    v.get("modelCode", ""),
                    v.get("series", "3 Series"),
                    v.get("category", "Sedan"),
                    v.get("tagline", ""),
                    v.get("price", "$0"),
                    v.get("priceNote", "Starting MSRP"),
                    v.get("powertrain", ""),
                    v.get("drivetrain", ""),
                    int(v.get("powerHp") or 0),
                    int(v.get("torqueNm") or 0),
                    v.get("acceleration", "4.0s"),
                    v.get("topSpeed", "250 km/h"),
                    1 if v.get("isElectric") else 0,
                    1 if v.get("isM") else 0,
                    v.get("badge", ""),
                    v.get("heroImage", ""),
                    v.get("interiorImage", ""),
                    json.dumps(v.get("features", []))
                ))
            conn.commit()
            print(f"[PYTHON DATABASE] Seeded {len(vehicles)} BMW vehicles into car_models.")
        except Exception as e:
            print(f"[PYTHON DATABASE SEED ERROR] Vehicles: {e}")

    cur.execute("SELECT COUNT(*) as count FROM dealerships")
    dealer_count = cur.fetchone()["count"]
    if dealer_count == 0 and DEALERS_JSON_PATH.exists():
        try:
            with open(DEALERS_JSON_PATH, "r", encoding="utf-8") as f:
                dealers = json.load(f)
            for d in dealers:
                cur.execute("""
                    INSERT OR REPLACE INTO dealerships (
                        id, name, city, address, phone, email, type, hours, image, features_json
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    d.get("id"),
                    d.get("name"),
                    d.get("city"),
                    d.get("address"),
                    d.get("phone", ""),
                    d.get("email", ""),
                    d.get("type", "Flagship Atelier"),
                    d.get("hours", "Mon-Sat: 09:30-19:30"),
                    d.get("image", ""),
                    json.dumps(d.get("features", []))
                ))
            conn.commit()
            print(f"[PYTHON DATABASE] Seeded {len(dealers)} dealerships into dealerships table.")
        except Exception as e:
            print(f"[PYTHON DATABASE SEED ERROR] Dealers: {e}")

    conn.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_database()
    seed_database()
    print(f"==================================================")
    print(f" BMW LUXURY FASTAPI ENGINE ACTIVE ON PORT {PORT}")
    print(f" Database: {DB_PATH}")
    print(f" Docs API: http://localhost:{PORT}/docs")
    print(f"==================================================")
    yield

app = FastAPI(
    title="BMW Luxury Experience REST API",
    description="High-Performance Python FastAPI Backend for BMW Luxury Platform with SQLite WAL Persistence",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def get_health():
    conn = get_db()
    cur = conn.cursor()
    car_count = cur.execute("SELECT COUNT(*) FROM car_models").fetchone()[0]
    dealer_count = cur.execute("SELECT COUNT(*) FROM dealerships").fetchone()[0]
    booking_count = cur.execute("SELECT COUNT(*) FROM test_drive_bookings").fetchone()[0]
    exact_spec_count = cur.execute("SELECT COUNT(*) FROM exact_spec_reservations").fetchone()[0]
    config_count = cur.execute("SELECT COUNT(*) FROM studio_configurations").fetchone()[0]
    sub_count = cur.execute("SELECT COUNT(*) FROM newsletter_subscribers").fetchone()[0]
    user_count = cur.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    conn.close()

    return {
        "status": "ok",
        "engine": "Python FastAPI (Uvicorn Async)",
        "database": "connected (SQLite Persistent WAL)",
        "server_time": datetime.utcnow().isoformat() + "Z",
        "metrics": {
            "cars_in_database": car_count,
            "dealers_in_database": dealer_count,
            "total_bookings_saved": booking_count,
            "exact_specs_saved": exact_spec_count,
            "studio_configurations_saved": config_count,
            "newsletter_subscribers": sub_count,
            "registered_users": user_count,
        }
    }

@app.get("/api/cars")
def get_cars(
    category: Optional[str] = None,
    q: Optional[str] = None,
    sort: Optional[str] = None
):
    conn = get_db()
    cur = conn.cursor()

    query = "SELECT * FROM car_models WHERE 1=1"
    params = []

    if category and category != "All Models":
        if category == "Electric Vehicles":
            query += " AND is_electric = 1"
        elif category == "BMW M Models":
            query += " AND is_m = 1"
        else:     
            query += " AND category = ?"
            params.append(category)

    if q:
        query += " AND (model_name LIKE ? OR series LIKE ? OR tagline LIKE ?)"
        wildcard = f"%{q}%"
        params.extend([wildcard, wildcard, wildcard])

    if sort == "acceleration":
        query += " ORDER BY CAST(acceleration AS REAL) ASC"
    elif sort == "power":
        query += " ORDER BY power_hp DESC"
    else:
        query += " ORDER BY series ASC"

    cur.execute(query, params)
    rows = cur.fetchall()
    conn.close()

    result = []
    for r in rows:
        d = dict(r)
        d["features"] = json.loads(d.get("features_json") or "[]")
        d["isElectric"] = bool(d.get("is_electric"))
        d["isM"] = bool(d.get("is_m"))
        result.append(d)

    return {"success": True, "count": len(result), "data": result}

@app.get("/api/cars/{car_id}")
def get_single_car(car_id: str):
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM car_models WHERE id = ?", (car_id,))
    row = cur.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Vehicle not found")

    d = dict(row)
    d["features"] = json.loads(d.get("features_json") or "[]")
    d["isElectric"] = bool(d.get("is_electric"))
    d["isM"] = bool(d.get("is_m"))
    return {"success": True, "data": d}

@app.get("/api/dealers")
def get_dealers():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM dealerships ORDER BY city ASC")
    rows = cur.fetchall()
    conn.close()

    dealers = []
    for r in rows:
        d = dict(r)
        d["features"] = json.loads(d.get("features_json") or "[]")
        dealers.append(d)

    return {"success": True, "count": len(dealers), "data": dealers}

@app.post("/api/bookings", status_code=201)
async def create_booking(request: Request):
    body = await request.json()

    first_name = (body.get("customer_first_name") or "").strip()
    last_name = (body.get("customer_last_name") or "").strip()
    email = (body.get("customer_email") or "").strip().lower()
    phone = (body.get("customer_phone") or "").strip()
    preferred_date = body.get("preferred_date")
    time_slot = body.get("time_slot")
    car_model_id = body.get("car_model_id") or "bmw-m8-gran-coupe"
    dealership_id = body.get("dealership_id") or "bmw-madurai-atelier"

    if not first_name or not last_name or not email or not phone:
        return JSONResponse(
            status_code=400,
            content={"success": False, "error": "Customer contact details are required."}
        )

    if not preferred_date or not time_slot:
        return JSONResponse(
            status_code=400,
            content={"success": False, "error": "Appointment date and time slot are required."}
        )

    conn = get_db()
    cur = conn.cursor()

    cur.execute("""
        SELECT id, booking_code, car_name, dealership_name, status
        FROM test_drive_bookings
        WHERE car_model_id = ?
          AND dealership_id = ?
          AND preferred_date = ?
          AND time_slot = ?
          AND status IN ('CONFIRMED', 'PENDING')
    """, (car_model_id, dealership_id, preferred_date, time_slot))
    conflict = cur.fetchone()

    if conflict:
        conn.close()
        return JSONResponse(
            status_code=409,
            content={
                "success": False,
                "code": "SLOT_ALREADY_BOOKED",
                "error": f"This vehicle ({conflict['car_name']}) is already reserved at {conflict['dealership_name']} on {preferred_date} for {time_slot}. Please select a different timing or date."
            }
        )

    cur.execute("SELECT model_name FROM car_models WHERE id = ?", (car_model_id,))
    car_row = cur.fetchone()
    car_name = car_row["model_name"] if car_row else "BMW Flagship Vehicle"

    cur.execute("SELECT name, city FROM dealerships WHERE id = ?", (dealership_id,))
    dealer_row = cur.fetchone()
    dealership_name = dealer_row["name"] if dealer_row else body.get("dealership_name", "BMW KUN Exclusive Flagship Madurai")
    dealership_city = dealer_row["city"] if dealer_row else body.get("dealership_city", "Madurai, Tamil Nadu")

    booking_code = f"BMW-TD-{random.randint(1000, 9999)}-M"

    cur.execute("""
        INSERT INTO test_drive_bookings (
            booking_code, car_model_id, car_name, dealership_id, dealership_name, dealership_city,
            customer_first_name, customer_last_name, customer_email, customer_phone,
            preferred_date, time_slot, has_license, status,
            configured_paint_name, configured_paint_hex, configured_wheels, configured_interior,
            delivery_target_date, delivery_type, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?, ?, ?, ?, ?, ?, ?)
    """, (
        booking_code,
        car_model_id,
        car_name,
        dealership_id,
        dealership_name,
        dealership_city,
        first_name,
        last_name,
        email,
        phone,
        preferred_date,
        time_slot,
        1 if body.get("has_license", True) else 0,
        body.get("configured_paint_name", "Isle of Man Green Metallic"),
        body.get("configured_paint_hex", "#0d4a38"),
        body.get("configured_wheels", '19"/20" M Double-Spoke 826 M'),
        body.get("configured_interior", "Merino Black Leather with M Carbon Bucket Seats"),
        body.get("delivery_target_date", ""),
        body.get("delivery_type", "Express Atelier Handover"),
        body.get("notes", "")
    ))
    conn.commit()

    cur.execute("SELECT * FROM test_drive_bookings WHERE booking_code = ?", (booking_code,))
    saved = dict(cur.fetchone())
    conn.close()

    print(f"[PYTHON BOOKING] Saved {booking_code} for {first_name} {last_name} at {dealership_name} in SQLite.")
    return {
        "success": True,
        "message": "Your Test Drive Request Has Been Submitted Successfully!",
        "booking": saved
    }

@app.get("/api/bookings/busy-slots")
def get_busy_slots(
    car_id: Optional[str] = None,
    dealer_id: Optional[str] = None,
    date: Optional[str] = None
):
    if not car_id or not dealer_id or not date:
        return {"success": True, "busy_slots": []}

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        SELECT time_slot FROM test_drive_bookings
        WHERE car_model_id = ?
          AND dealership_id = ?
          AND preferred_date = ?
          AND status IN ('CONFIRMED', 'PENDING')
    """, (car_id, dealer_id, date))
    rows = cur.fetchall()
    conn.close()

    return {"success": True, "busy_slots": [r["time_slot"] for r in rows]}

@app.api_route("/api/bookings/{booking_id}/status", methods=["POST", "PATCH"])
async def update_booking_status(booking_id: str, request: Request):
    body = await request.json()
    status_val = body.get("status")
    admin_passcode = body.get("admin_passcode")

    if admin_passcode not in ["admin123", "bmw2026"]:
        return JSONResponse(
            status_code=401,
            content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."}
        )

    valid_statuses = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED", "REJECTED"]
    normalized_status = "REJECTED" if status_val == "REJECTED" else ("CANCELLED" if status_val == "CANCELLED" else status_val)
    if status_val not in valid_statuses:
        return JSONResponse(
            status_code=400,
            content={"success": False, "error": "Invalid status value."}
        )

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        UPDATE test_drive_bookings
        SET status = ?
        WHERE id = ? OR booking_code = ?
    """, (normalized_status, booking_id, booking_id))
    conn.commit()

    cur.execute("SELECT * FROM test_drive_bookings WHERE id = ? OR booking_code = ?", (booking_id, booking_id))
    row = cur.fetchone()
    conn.close()

    if not row:
        return JSONResponse(status_code=404, content={"success": False, "error": "Booking not found."})

    updated = dict(row)
    print(f"[PYTHON ADMIN] Updated booking {updated['booking_code']} status to {status_val}")
    return {
        "success": True,
        "message": f"Booking status updated to {status_val}",
        "booking": updated
    }

@app.get("/api/bookings")
def get_bookings(
    email: Optional[str] = None,
    city: Optional[str] = None,
    status: Optional[str] = None
):
    conn = get_db()
    cur = conn.cursor()
    query = "SELECT * FROM test_drive_bookings WHERE 1=1"
    params = []

    if email:
        query += " AND customer_email = ?"
        params.append(email.lower().strip())
    if city and city != "ALL":
        query += " AND dealership_city LIKE ?"
        params.append(f"%{city}%")
    if status and status != "ALL":
        query += " AND status = ?"
        params.append(status)

    query += " ORDER BY created_at DESC LIMIT 100"
    cur.execute(query, params)
    rows = cur.fetchall()
    conn.close()

    return {"success": True, "count": len(rows), "data": [dict(r) for r in rows]}

@app.get("/api/bookings/{code}")
def get_single_booking(code: str):
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM test_drive_bookings WHERE booking_code = ? OR id = ?", (code, code))
    row = cur.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Booking reference not found")

    return {"success": True, "data": dict(row)}

@app.post("/api/configurations", status_code=201)
async def save_configuration(request: Request):
    body = await request.json()
    paint_name = body.get("paint_name")
    wheel_name = body.get("wheel_name")

    if not paint_name or not wheel_name:
        return JSONResponse(
            status_code=400,
            content={"success": False, "error": "Paint finish and wheel specifications are required."}
        )

    spec_code = f"BMW-SPEC-{random.randint(1000, 9999)}-M"

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO studio_configurations (
            spec_code, model_name, paint_name, paint_hex, paint_family,
            wheel_name, wheel_finish, wheel_diameter, interior_trim,
            power_hp, acceleration, base_msrp
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        spec_code,
        body.get("model_name", "BMW M4 Competition Coupé"),
        paint_name,
        body.get("paint_hex", "#0d4a38"),
        body.get("paint_family", "M Performance"),
        wheel_name,
        body.get("wheel_finish", "Bicolor Black / Silver"),
        body.get("wheel_diameter", '20"'),
        body.get("interior_trim", "Merino Black Leather with M Carbon Bucket Seats"),
        int(body.get("power_hp") or 503),
        body.get("acceleration", "3.4s"),
        body.get("base_msrp", "$79,100")
    ))
    conn.commit()

    cur.execute("SELECT * FROM studio_configurations WHERE spec_code = ?", (spec_code,))
    saved = dict(cur.fetchone())
    conn.close()

    print(f"[PYTHON STUDIO] Bespoke configuration {spec_code} saved.")
    return {
        "success": True,
        "message": "Bespoke Studio configuration saved to atelier database.",
        "configuration": saved
    }

@app.get("/api/configurations")
def get_configurations():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM studio_configurations ORDER BY created_at DESC LIMIT 50")
    rows = cur.fetchall()
    conn.close()

    return {"success": True, "count": len(rows), "data": [dict(r) for r in rows]}

@app.post("/api/exact-spec-reservations", status_code=201)
async def create_exact_spec_reservation(request: Request):
    body = await request.json()

    first_name = (body.get("customer_first_name") or "").strip()
    last_name = (body.get("customer_last_name") or "").strip()
    email = (body.get("customer_email") or "").strip().lower()
    phone = (body.get("customer_phone") or "").strip()
    paint_name = body.get("selected_paint_name")
    wheel_name = body.get("selected_wheel_name")

    if not first_name:
        raise HTTPException(status_code=400, detail="First name is required.")
    if not last_name:
        raise HTTPException(status_code=400, detail="Last name is required.")
    if not email or not re.match(r"^\S+@\S+\.\S+$", email):
        raise HTTPException(status_code=400, detail="Valid email address is required.")
    if not phone:
        raise HTTPException(status_code=400, detail="Phone number is required.")
    if not paint_name or not wheel_name:
        raise HTTPException(status_code=400, detail="Complete bespoke vehicle specification details are required.")

    code = f"BMW-SPEC-2026-{random.randint(1000, 9999)}"

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO exact_spec_reservations (
            reservation_code, model_id, model_name, customer_first_name, customer_last_name,
            customer_email, customer_phone, dealership_id, dealership_name, dealership_city,
            selected_paint_name, selected_paint_hex, selected_wheel_name, selected_wheel_finish,
            selected_interior, optional_packages, custom_notes, estimated_delivery, total_price, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
    """, (
        code,
        body.get("model_id", "m4-competition"),
        body.get("model_name", "BMW M4 Competition Coupé"),
        first_name,
        last_name,
        email,
        phone,
        body.get("dealership_id", "bmw-madurai"),
        body.get("dealership_name", "BMW KUN Exclusive Atelier Madurai"),
        body.get("dealership_city", "Madurai"),
        paint_name,
        body.get("selected_paint_hex", "#0d4a38"),
        wheel_name,
        body.get("selected_wheel_finish", "Diamond Cut / Bicolor"),
        body.get("selected_interior", "Merino Black Leather with M Carbon Bucket Seats"),
        body.get("optional_packages", "Standard M Competition Package"),
        body.get("custom_notes", ""),
        body.get("estimated_delivery", "4 to 6 Weeks Atelier Delivery"),
        body.get("total_price", "$79,100")
    ))
    conn.commit()

    cur.execute("SELECT * FROM exact_spec_reservations WHERE reservation_code = ?", (code,))
    saved = dict(cur.fetchone())
    conn.close()

    print(f"[PYTHON EXACT SPEC] Created reservation {code} for {first_name} {last_name}")
    return {
        "success": True,
        "message": "Your Custom BMW Specification Request Has Been Submitted Successfully!",
        "reservation": saved
    }

@app.get("/api/exact-spec-reservations")
def get_exact_spec_reservations(status: Optional[str] = None, search: Optional[str] = None):
    conn = get_db()
    cur = conn.cursor()
    query = "SELECT * FROM exact_spec_reservations WHERE 1=1"
    params = []

    if status and status != "ALL":
        query += " AND status = ?"
        params.append(status)
    if search and search.strip():
        q = f"%{search.strip().lower()}%"
        query += " AND (LOWER(customer_first_name) LIKE ? OR LOWER(customer_last_name) LIKE ? OR LOWER(customer_email) LIKE ? OR LOWER(reservation_code) LIKE ? OR LOWER(selected_paint_name) LIKE ?)"
        params.extend([q, q, q, q, q])

    query += " ORDER BY created_at DESC LIMIT 200"
    cur.execute(query, tuple(params))
    rows = cur.fetchall()
    conn.close()

    return {"success": True, "count": len(rows), "data": [dict(r) for r in rows]}

@app.api_route("/api/exact-spec-reservations/{code}/status", methods=["POST", "PATCH"])
async def update_exact_spec_status(code: str, request: Request):
    body = await request.json()
    status_val = body.get("status")
    admin_passcode = body.get("admin_passcode")

    if admin_passcode not in ["admin123", "bmw2026"]:
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    valid_statuses = ["PENDING", "CONFIRMED", "CANCELLED", "REJECTED"]
    if status_val not in valid_statuses:
        return JSONResponse(status_code=400, content={"success": False, "error": "Invalid status value."})

    normalized_status = "REJECTED" if status_val == "REJECTED" else ("CANCELLED" if status_val == "CANCELLED" else status_val)

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        UPDATE exact_spec_reservations
        SET status = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? OR reservation_code = ?
    """, (normalized_status, code, code))
    conn.commit()

    cur.execute("SELECT * FROM exact_spec_reservations WHERE id = ? OR reservation_code = ?", (code, code))
    row = cur.fetchone()
    conn.close()

    if not row:
        return JSONResponse(status_code=404, content={"success": False, "error": "Reservation record not found."})

    return {
        "success": True,
        "message": f"Specification request status updated to {normalized_status}",
        "reservation": dict(row)
    }

@app.post("/api/newsletter", status_code=201)
async def subscribe_newsletter(request: Request):
    body = await request.json()
    email = (body.get("email") or "").strip().lower()
    interest = body.get("interest_category") or "All BMW Luxury & M Power"

    if not email or not re.match(r"^\S+@\S+\.\S+$", email):
        return JSONResponse(
            status_code=400,
            content={"success": False, "error": "Valid VIP client email required."}
        )

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT id FROM newsletter_subscribers WHERE email = ?", (email,))
    existing = cur.fetchone()

    if existing:
        conn.close()
        return {
            "success": True,
            "message": "Client is already subscribed to the BMW Dispatch.",
            "is_existing": True
        }

    cur.execute("INSERT INTO newsletter_subscribers (email, interest_category) VALUES (?, ?)", (email, interest))
    conn.commit()

    cur.execute("SELECT * FROM newsletter_subscribers WHERE email = ?", (email,))
    saved = dict(cur.fetchone())
    conn.close()

    print(f"[PYTHON NEWSLETTER] New subscriber: {email}")
    return {
        "success": True,
        "message": "Welcome to the BMW Dispatch. Invitation and telemetry bulletins activated.",
        "subscriber": saved
    }

@app.get("/api/newsletter")
def get_newsletter_subscribers():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC LIMIT 100")
    rows = cur.fetchall()
    conn.close()

    return {"success": True, "count": len(rows), "data": [dict(r) for r in rows]}

@app.post("/api/auth/register", status_code=201)
async def register_user(request: Request):
    body = await request.json()
    name = (body.get("name") or "").strip()
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""

    if not name or not email or not password:
        return JSONResponse(status_code=400, content={"success": False, "error": "Name, email, and password required"})

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT id FROM users WHERE email = ?", (email,))
    if cur.fetchone():
        conn.close()
        return JSONResponse(status_code=409, content={"success": False, "error": "User already exists with this email"})

    cur.execute("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'client')", (
        name,
        email,
        f"hash_{password}"
    ))
    conn.commit()

    cur.execute("SELECT id, name, email, role, created_at FROM users WHERE email = ?", (email,))
    user = dict(cur.fetchone())
    conn.close()

    return {"success": True, "user": user}

@app.post("/api/auth/login")
async def login_user(request: Request):
    body = await request.json()
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT id, name, email, role, created_at, password_hash FROM users WHERE email = ?", (email,))
    row = cur.fetchone()
    conn.close()

    if not row or row["password_hash"] != f"hash_{password}":
        return JSONResponse(status_code=401, content={"success": False, "error": "Invalid email or credentials"})

    user = dict(row)
    del user["password_hash"]
    token = f"bmw_token_{user['id']}_{int(time.time() * 1000)}"

    return {"success": True, "user": user, "token": token}

# ==============================================================================
# ADMIN CMS: IMAGE UPLOAD, VEHICLE MANAGEMENT, DEALER MANAGEMENT & AREA EMAILS
# ==============================================================================

def verify_admin_passcode(passcode: Optional[str]):
    if passcode not in ["admin123", "bmw2026"]:
        return False
    return True

@app.post("/api/admin/upload-image")
async def admin_upload_image(
    file: UploadFile = File(...),
    admin_passcode: str = Form(...)
):
    if not verify_admin_passcode(admin_passcode):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    if not file.filename:
        return JSONResponse(status_code=400, content={"success": False, "error": "No image file provided."})

    ext = Path(file.filename).suffix.lower()
    if ext not in [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]:
        return JSONResponse(status_code=400, content={"success": False, "error": "Unsupported image format. Use JPG, PNG, WEBP, GIF, or AVIF."})

    safe_stem = re.sub(r"[^a-zA-Z0-9_-]", "_", Path(file.filename).stem)[:40]
    unique_name = f"bmw_{int(time.time())}_{safe_stem}{ext}"
    dest_path = UPLOADS_DIR / unique_name

    with open(dest_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    public_url = f"/images/uploads/{unique_name}"
    print(f"[ADMIN UPLOAD] Saved image: {public_url}")
    return {"success": True, "url": public_url, "filename": unique_name}


@app.post("/api/admin/cars", status_code=201)
async def admin_create_car(request: Request):
    body = await request.json()
    if not verify_admin_passcode(body.get("admin_passcode")):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    model_name = (body.get("model_name") or "").strip()
    price = (body.get("price") or "").strip()
    series = (body.get("series") or "Custom Series").strip()
    category = (body.get("category") or "Sedan").strip()

    if not model_name or not price:
        return JSONResponse(status_code=400, content={"success": False, "error": "Model name and price are required."})

    slug = re.sub(r"[^a-z0-9]+", "-", model_name.lower()).strip("-")
    car_id = (body.get("id") or f"{slug}-{random.randint(100, 999)}").strip()
    features = body.get("features") or []
    if isinstance(features, str):
        features = [f.strip() for f in features.split(",") if f.strip()]

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO car_models (
            id, model_name, model_code, series, category, tagline, price, price_note,
            powertrain, drivetrain, power_hp, torque_nm, acceleration, top_speed,
            is_electric, is_m, badge, hero_image, interior_image, features_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        car_id,
        model_name,
        body.get("model_code") or "G8X",
        series,
        category,
        body.get("tagline") or "Bespoke BMW Flagship Engineering",
        price,
        body.get("price_note") or "Base MSRP (Ex-Showroom)",
        body.get("powertrain") or "3.0L TwinPower Turbo Inline-6",
        body.get("drivetrain") or "M xDrive All-Wheel Drive",
        int(body.get("power_hp") or 503),
        int(body.get("torque_nm") or 650),
        body.get("acceleration") or "3.5s",
        body.get("top_speed") or "250 km/h",
        1 if body.get("is_electric") else 0,
        1 if body.get("is_m") else 0,
        body.get("badge") or "NEW ARRIVAL",
        body.get("hero_image") or "/images/bmw_models/bmw-m4-coupe.jpg",
        body.get("interior_image") or "/images/bmw_models/bmw_interior_cockpit.jpg",
        json.dumps(features)
    ))
    conn.commit()
    cur.execute("SELECT * FROM car_models WHERE id = ?", (car_id,))
    saved = dict(cur.fetchone())
    saved["features"] = json.loads(saved.get("features_json") or "[]")
    saved["isElectric"] = bool(saved.get("is_electric"))
    saved["isM"] = bool(saved.get("is_m"))
    conn.close()
    print(f"[ADMIN CMS] Created vehicle: {model_name} ({car_id})")
    return {"success": True, "message": f"Vehicle '{model_name}' added successfully.", "data": saved}


@app.put("/api/admin/cars/{car_id}")
async def admin_update_car(car_id: str, request: Request):
    body = await request.json()
    if not verify_admin_passcode(body.get("admin_passcode")):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM car_models WHERE id = ?", (car_id,))
    existing = cur.fetchone()
    if not existing:
        conn.close()
        return JSONResponse(status_code=404, content={"success": False, "error": "Vehicle not found."})

    existing_dict = dict(existing)
    features = body.get("features")
    if features is None:
        features_json = existing_dict.get("features_json") or "[]"
    elif isinstance(features, str):
        features_json = json.dumps([f.strip() for f in features.split(",") if f.strip()])
    else:
        features_json = json.dumps(features)

    cur.execute("""
        UPDATE car_models SET
            model_name = ?,
            model_code = ?,
            series = ?,
            category = ?,
            tagline = ?,
            price = ?,
            price_note = ?,
            powertrain = ?,
            drivetrain = ?,
            power_hp = ?,
            torque_nm = ?,
            acceleration = ?,
            top_speed = ?,
            is_electric = ?,
            is_m = ?,
            badge = ?,
            hero_image = ?,
            interior_image = ?,
            features_json = ?
        WHERE id = ?
    """, (
        (body.get("model_name") or existing_dict["model_name"]).strip(),
        body.get("model_code") if body.get("model_code") is not None else existing_dict["model_code"],
        body.get("series") or existing_dict["series"],
        body.get("category") or existing_dict["category"],
        body.get("tagline") if body.get("tagline") is not None else existing_dict["tagline"],
        (body.get("price") or existing_dict["price"]).strip(),
        body.get("price_note") if body.get("price_note") is not None else existing_dict["price_note"],
        body.get("powertrain") if body.get("powertrain") is not None else existing_dict["powertrain"],
        body.get("drivetrain") if body.get("drivetrain") is not None else existing_dict["drivetrain"],
        int(body.get("power_hp") if body.get("power_hp") is not None else (existing_dict["power_hp"] or 0)),
        int(body.get("torque_nm") if body.get("torque_nm") is not None else (existing_dict["torque_nm"] or 0)),
        body.get("acceleration") if body.get("acceleration") is not None else existing_dict["acceleration"],
        body.get("top_speed") if body.get("top_speed") is not None else existing_dict["top_speed"],
        1 if (body.get("is_electric") if "is_electric" in body else existing_dict["is_electric"]) else 0,
        1 if (body.get("is_m") if "is_m" in body else existing_dict["is_m"]) else 0,
        body.get("badge") if body.get("badge") is not None else existing_dict["badge"],
        body.get("hero_image") if body.get("hero_image") is not None else existing_dict["hero_image"],
        body.get("interior_image") if body.get("interior_image") is not None else existing_dict["interior_image"],
        features_json,
        car_id
    ))
    conn.commit()
    cur.execute("SELECT * FROM car_models WHERE id = ?", (car_id,))
    updated = dict(cur.fetchone())
    updated["features"] = json.loads(updated.get("features_json") or "[]")
    updated["isElectric"] = bool(updated.get("is_electric"))
    updated["isM"] = bool(updated.get("is_m"))
    conn.close()
    print(f"[ADMIN CMS] Updated vehicle: {updated['model_name']} ({car_id})")
    return {"success": True, "message": f"Vehicle '{updated['model_name']}' updated.", "data": updated}


@app.delete("/api/admin/cars/{car_id}")
async def admin_delete_car(car_id: str, request: Request):
    passcode = request.headers.get("X-Admin-Passcode") or request.query_params.get("admin_passcode")
    if not passcode:
        try:
            body = await request.json()
            passcode = body.get("admin_passcode")
        except Exception:
            passcode = None

    if not verify_admin_passcode(passcode):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    conn = get_db()
    cur = conn.cursor()
    cur.execute("DELETE FROM car_models WHERE id = ?", (car_id,))
    deleted = cur.rowcount
    conn.commit()
    conn.close()
    if deleted == 0:
        return JSONResponse(status_code=404, content={"success": False, "error": "Vehicle not found."})
    print(f"[ADMIN CMS] Deleted vehicle: {car_id}")
    return {"success": True, "message": "Vehicle removed from fleet."}


@app.post("/api/admin/dealers", status_code=201)
async def admin_create_dealer(request: Request):
    body = await request.json()
    if not verify_admin_passcode(body.get("admin_passcode")):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    name = (body.get("name") or "").strip()
    city = (body.get("city") or "").strip()
    address = (body.get("address") or "").strip()
    if not name or not city or not address:
        return JSONResponse(status_code=400, content={"success": False, "error": "Dealer name, city, and address are required."})

    slug = re.sub(r"[^a-z0-9]+", "-", city.lower()).strip("-")
    dealer_id = (body.get("id") or f"bmw-{slug}-{random.randint(100, 999)}").strip()
    features = body.get("features") or ["VIP Lounge", "M Performance Studio", "Test Track"]
    if isinstance(features, str):
        features = [f.strip() for f in features.split(",") if f.strip()]

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO dealerships (id, name, city, address, phone, email, type, hours, image, features_json)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        dealer_id,
        name,
        city,
        address,
        body.get("phone") or "+91 452 000 0000",
        body.get("email") or f"concierge.{slug}@bmw-atelier.com",
        body.get("type") or "Flagship Atelier",
        body.get("hours") or "Mon - Sun: 09:30 AM - 08:00 PM",
        body.get("image") or "/images/dealers/madurai_atelier.jpg",
        json.dumps(features)
    ))
    conn.commit()
    cur.execute("SELECT * FROM dealerships WHERE id = ?", (dealer_id,))
    saved = dict(cur.fetchone())
    saved["features"] = json.loads(saved.get("features_json") or "[]")
    conn.close()
    return {"success": True, "message": f"Atelier '{name}' added.", "data": saved}


@app.put("/api/admin/dealers/{dealer_id}")
async def admin_update_dealer(dealer_id: str, request: Request):
    body = await request.json()
    if not verify_admin_passcode(body.get("admin_passcode")):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM dealerships WHERE id = ?", (dealer_id,))
    existing = cur.fetchone()
    if not existing:
        conn.close()
        return JSONResponse(status_code=404, content={"success": False, "error": "Atelier not found."})

    d = dict(existing)
    features = body.get("features")
    if features is None:
        features_json = d.get("features_json") or "[]"
    elif isinstance(features, str):
        features_json = json.dumps([f.strip() for f in features.split(",") if f.strip()])
    else:
        features_json = json.dumps(features)

    cur.execute("""
        UPDATE dealerships SET
            name = ?, city = ?, address = ?, phone = ?, email = ?, type = ?, hours = ?, image = ?, features_json = ?
        WHERE id = ?
    """, (
        (body.get("name") or d["name"]).strip(),
        (body.get("city") or d["city"]).strip(),
        (body.get("address") or d["address"]).strip(),
        body.get("phone") if body.get("phone") is not None else d["phone"],
        body.get("email") if body.get("email") is not None else d["email"],
        body.get("type") if body.get("type") is not None else d["type"],
        body.get("hours") if body.get("hours") is not None else d["hours"],
        body.get("image") if body.get("image") is not None else d["image"],
        features_json,
        dealer_id
    ))
    conn.commit()
    cur.execute("SELECT * FROM dealerships WHERE id = ?", (dealer_id,))
    updated = dict(cur.fetchone())
    updated["features"] = json.loads(updated.get("features_json") or "[]")
    conn.close()
    return {"success": True, "message": f"Atelier '{updated['name']}' updated.", "data": updated}


@app.delete("/api/admin/dealers/{dealer_id}")
async def admin_delete_dealer(dealer_id: str, request: Request):
    passcode = request.headers.get("X-Admin-Passcode") or request.query_params.get("admin_passcode")
    if not verify_admin_passcode(passcode):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})

    conn = get_db()
    cur = conn.cursor()
    cur.execute("DELETE FROM dealerships WHERE id = ?", (dealer_id,))
    deleted = cur.rowcount
    conn.commit()
    conn.close()
    if deleted == 0:
        return JSONResponse(status_code=404, content={"success": False, "error": "Atelier not found."})
    return {"success": True, "message": "Atelier deleted."}


@app.post("/api/dealer-inquiries", status_code=201)
async def create_dealer_inquiry(request: Request):
    body = await request.json()
    dealership_id = (body.get("dealership_id") or "").strip()
    dealership_name = (body.get("dealership_name") or "").strip()
    dealership_city = (body.get("dealership_city") or "").strip()
    dealership_email = (body.get("dealership_email") or "").strip()
    customer_name = (body.get("customer_name") or "").strip()
    customer_email = (body.get("customer_email") or "").strip().lower()
    customer_phone = (body.get("customer_phone") or "").strip()
    subject = (body.get("subject") or "VIP Atelier Concierge Inquiry").strip()
    message = (body.get("message") or "").strip()

    if not customer_name or not customer_email or not message:
        return JSONResponse(status_code=400, content={"success": False, "error": "Name, email, and message are required."})
    if not re.match(r"^\S+@\S+\.\S+$", customer_email):
        return JSONResponse(status_code=400, content={"success": False, "error": "Valid email address is required."})

    inquiry_code = f"BMW-MSG-{random.randint(1000, 9999)}"
    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO dealer_inquiries (
            inquiry_code, dealership_id, dealership_name, dealership_city, dealership_email,
            customer_name, customer_email, customer_phone, subject, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW')
    """, (
        inquiry_code, dealership_id, dealership_name, dealership_city, dealership_email,
        customer_name, customer_email, customer_phone, subject, message
    ))
    conn.commit()
    cur.execute("SELECT * FROM dealer_inquiries WHERE inquiry_code = ?", (inquiry_code,))
    saved = dict(cur.fetchone())
    conn.close()
    print(f"[AREA EMAIL INQUIRY] {inquiry_code} -> {dealership_email} ({dealership_city})")
    return {"success": True, "message": f"Message delivered to {dealership_email}!", "inquiry": saved}


@app.get("/api/dealer-inquiries")
def get_dealer_inquiries():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM dealer_inquiries ORDER BY id DESC LIMIT 200")
    rows = cur.fetchall()
    conn.close()
    return {"success": True, "count": len(rows), "data": [dict(r) for r in rows]}


@app.post("/api/dealer-inquiries/{code}/status")
async def update_dealer_inquiry_status(code: str, request: Request):
    body = await request.json()
    if not verify_admin_passcode(body.get("admin_passcode")):
        return JSONResponse(status_code=401, content={"success": False, "error": "Unauthorized: Invalid Admin Passcode."})
    status_val = body.get("status")
    if status_val not in ["NEW", "REPLIED", "ARCHIVED"]:
        return JSONResponse(status_code=400, content={"success": False, "error": "Invalid status."})
    conn = get_db()
    cur = conn.cursor()
    cur.execute("UPDATE dealer_inquiries SET status = ? WHERE inquiry_code = ? OR id = ?", (status_val, code, code))
    conn.commit()
    cur.execute("SELECT * FROM dealer_inquiries WHERE inquiry_code = ? OR id = ?", (code, code))
    row = cur.fetchone()
    conn.close()
    if not row:
        return JSONResponse(status_code=404, content={"success": False, "error": "Inquiry not found."})
    return {"success": True, "inquiry": dict(row)}


# ==============================================================================
# ZERO-LAG VISITOR ENTRY & EXIT TRACKING (WHEN ENTERED, WHEN EXITED, EXIT SECTION)
# ==============================================================================

@app.post("/api/analytics/visit", status_code=201)
async def record_visit_start(request: Request):
    try:
        body = await request.json()
    except Exception:
        body = {}

    visit_token = (body.get("visit_token") or f"v_{int(time.time() * 1000)}").strip()[:80]
    entered_at = (body.get("entered_at") or datetime.now().strftime("%Y-%m-%d %H:%M:%S")).strip()

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT OR IGNORE INTO visitor_logs (visit_token, entered_at, status)
        VALUES (?, ?, 'ACTIVE')
    """, (visit_token, entered_at))
    conn.commit()
    conn.close()
    return {"success": True, "visit_token": visit_token}


@app.post("/api/analytics/visit-exit", status_code=200)
async def record_visit_exit(request: Request):
    try:
        raw_body = await request.body()
        body = json.loads(raw_body.decode("utf-8")) if raw_body else {}
    except Exception:
        body = {}

    visit_token = (body.get("visit_token") or "").strip()[:80]
    exited_at = (body.get("exited_at") or datetime.now().strftime("%Y-%m-%d %H:%M:%S")).strip()
    duration_sec = max(1, int(body.get("duration_sec") or 1))
    exit_section = (body.get("exit_section") or "Hero Section").strip()[:80]
    entered_at = (body.get("entered_at") or exited_at).strip()

    if not visit_token:
        return {"success": False}

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT id FROM visitor_logs WHERE visit_token = ?", (visit_token,))
    existing = cur.fetchone()
    if existing:
        cur.execute("""
            UPDATE visitor_logs
            SET exited_at = ?, duration_sec = ?, exit_section = ?, status = 'EXITED'
            WHERE visit_token = ?
        """, (exited_at, duration_sec, exit_section, visit_token))
    else:
        cur.execute("""
            INSERT INTO visitor_logs (visit_token, entered_at, exited_at, duration_sec, exit_section, status)
            VALUES (?, ?, ?, ?, ?, 'EXITED')
        """, (visit_token, entered_at, exited_at, duration_sec, exit_section))
    conn.commit()
    conn.close()
    return {"success": True}


@app.post("/api/analytics/event", status_code=201)
async def record_analytics_event(request: Request):
    return {"success": True}


@app.get("/api/analytics/summary")
def get_analytics_summary():
    conn = get_db()
    cur = conn.cursor()

    total_visits = cur.execute("SELECT COUNT(*) FROM visitor_logs").fetchone()[0]
    active_now = cur.execute("SELECT COUNT(*) FROM visitor_logs WHERE status = 'ACTIVE'").fetchone()[0]
    exited_count = cur.execute("SELECT COUNT(*) FROM visitor_logs WHERE status = 'EXITED'").fetchone()[0]

    avg_row = cur.execute("""
        SELECT AVG(duration_sec) as avg_dur FROM visitor_logs WHERE status = 'EXITED' AND duration_sec > 0
    """).fetchone()
    avg_duration_sec = round(avg_row["avg_dur"] or 0, 1) if avg_row else 0

    exit_rows = cur.execute("""
        SELECT exit_section, COUNT(*) as exits
        FROM visitor_logs
        WHERE status = 'EXITED' AND exit_section IS NOT NULL
        GROUP BY exit_section
        ORDER BY exits DESC
        LIMIT 10
    """).fetchall()
    exit_sections = [{"section": r["exit_section"], "exits": r["exits"]} for r in exit_rows]

    recent_rows = cur.execute("""
        SELECT id, entered_at, exited_at, duration_sec, exit_section, status
        FROM visitor_logs
        ORDER BY id DESC
        LIMIT 50
    """).fetchall()
    visitor_logs = [dict(r) for r in recent_rows]

    conn.close()
    return {
        "success": True,
        "summary": {
            "total_visits": total_visits,
            "active_now": active_now,
            "exited_count": exited_count,
            "avg_duration_sec": avg_duration_sec,
            "exit_sections": exit_sections,
            "visitor_logs": visitor_logs,
        }
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=PORT, reload=False, app_dir=str(BASE_DIR))

