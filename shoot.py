"""Shoot the 4 staged screenshots (shots.json) with Playwright chromium.

Usage: node serve.ts --port 8080  (in another shell) then  python3 shoot.py
Writes JPEGs into screenshots/ (names from shots.json). Prints console/page errors.
"""
import json

from playwright.sync_api import sync_playwright

shots = json.load(open("shots.json"))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 720})
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    for s in shots:
        pg.goto("http://localhost:8080/index.html" + s["query"])
        pg.wait_for_function("window.__shotReady === true", timeout=15000)
        pg.screenshot(path="screenshots/" + s["name"], type="jpeg", quality=85)
        print(s["name"], "done")
    print("ERRORS:", errs if errs else "none")
    b.close()
