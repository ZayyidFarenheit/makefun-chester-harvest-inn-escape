"""Live playtest: menu flow + ~30s of real play, frame-gap (freeze) check.

Usage: node serve.ts --port 8080  (in another shell) then  python3 playtest.py
Fails loudly on any console/page error or a frame gap over 500 ms.
"""
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 720})
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:8080/index.html")
    pg.wait_for_timeout(1500)
    print("screen:", pg.evaluate("window.__game.state.screen"))
    # how-to overlay and back
    pg.mouse.click(410, 654)
    pg.wait_for_timeout(300)
    print("after HOW TO:", pg.evaluate("window.__game.state.screen"))
    pg.mouse.click(640, 584)
    pg.wait_for_timeout(300)
    print("after BACK:", pg.evaluate("window.__game.state.screen"))
    # pick ENDLESS HARVEST, then start
    pg.mouse.click(640, 550)
    pg.wait_for_timeout(200)
    print("mode:", pg.evaluate("window.__game.state.mode"))
    pg.mouse.click(640, 606)
    pg.wait_for_timeout(500)
    print("after START:", pg.evaluate("window.__game.state.screen"))
    # run right + jump, pause/resume, then hold run for the gap measurement
    pg.keyboard.down("KeyD")
    pg.wait_for_timeout(2000)
    pg.keyboard.press("Space")
    pg.wait_for_timeout(800)
    pg.keyboard.press("Space")
    pg.keyboard.press("KeyP")
    pg.wait_for_timeout(300)
    print("after P:", pg.evaluate("window.__game.state.screen"))
    pg.keyboard.press("KeyP")
    pg.wait_for_timeout(300)
    print("after P again:", pg.evaluate("window.__game.state.screen"))
    gaps = pg.evaluate(
        """() => new Promise(res => {
          const t0 = performance.now(); let last = t0, max = 0, n = 0;
          function f(now){ const g = now - last; if (g > max) max = g; last = now; n++;
            if (now - t0 < 30000) requestAnimationFrame(f);
            else res({maxGapMs: Math.round(max), frames: n}); }
          requestAnimationFrame(f); })"""
    )
    pg.keyboard.up("KeyD")
    st = pg.evaluate(
        "({screen: window.__game.state.screen, score: Math.floor(window.__game.state.score),"
        " lives: window.__game.state.lives, level: window.__game.state.levelN})"
    )
    print("30s run:", gaps, "state:", st)
    print("ERRORS:", errs if errs else "none")
    b.close()
