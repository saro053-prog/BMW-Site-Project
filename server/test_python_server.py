import urllib.request
import json
import subprocess
import time
import sys
import os

server_py = os.path.join(os.path.dirname(__file__), "main.py")
print("Starting Python FastAPI server:", server_py)

proc = subprocess.Popen([sys.executable, server_py])
try:
    time.sleep(3)

    print("\n--- PROBING /api/health ---")
    with urllib.request.urlopen("http://localhost:3001/api/health") as response:
        health_data = json.loads(response.read().decode())
        print("Status code:", response.status)
        print("Health response:", json.dumps(health_data, indent=2))

    print("\n--- PROBING /api/cars ---")
    with urllib.request.urlopen("http://localhost:3001/api/cars") as response:
        cars_data = json.loads(response.read().decode())
        print("Cars count:", cars_data.get("count"))
        if cars_data.get("data"):
            first_car = cars_data["data"][0]
            print("First car:", first_car.get("model_name"), "| Power:", first_car.get("power_hp"), "HP")

    print("\n--- PROBING /api/dealers ---")
    with urllib.request.urlopen("http://localhost:3001/api/dealers") as response:
        dealers_data = json.loads(response.read().decode())
        print("Dealers count:", dealers_data.get("count"))
        for d in dealers_data.get("data", [])[:3]:
            print("  Dealer:", d.get("name"), "| City:", d.get("city"))

    print("\n--- PROBING POST /api/bookings ---")
    test_booking_payload = {
        "car_model_id": "bmw-m4-competition",
        "dealership_id": "bmw-madurai-atelier",
        "customer_first_name": "Antigravity",
        "customer_last_name": "Tester",
        "customer_email": "tester@example.com",
        "customer_phone": "+91 9876543210",
        "preferred_date": "2026-12-01",
        "time_slot": "11:00 AM",
        "has_license": True,
        "notes": "Automated verification test of Python FastAPI backend."
    }
    req = urllib.request.Request(
        "http://localhost:3001/api/bookings",
        data=json.dumps(test_booking_payload).encode(),
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    with urllib.request.urlopen(req) as response:
        booking_res = json.loads(response.read().decode())
        print("Booking response:", booking_res.get("message"))
        print("Generated booking code:", booking_res.get("booking", {}).get("booking_code"))

    print("\n>>> ALL PYTHON FASTAPI ENDPOINTS PASSED FLAWLESSLY! <<<")

finally:
    proc.terminate()
    try:
        proc.wait(timeout=2)
    except Exception:
        proc.kill()
    print("Python test server stopped.")

