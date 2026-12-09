# Browser tests

These run the real app in headless Chromium (Firebase is replaced by a small stub and the network is blocked except localhost), with seeded sample data.

Setup once: `pip install playwright && playwright install chromium`

| Command | What it checks |
|---|---|
| `python3 tests/browser/regression.py` | wallet and loan interest maths, loan payments (no double counting), every page in light and dark (no JS errors, no sideways scroll), status-bar colour equals the page background, the hero scene geometry (Fin sits on the card, bubble above it), the starter quiz |
| `python3 tests/browser/ux_audit.py ROOT 360` | measured UX audit per page and theme: overflow, clipped text, tap targets under 36px, text under 11px, unlabeled controls, WCAG contrast (pass `412` or `1024` too) |
| `python3 tests/browser/zoom_lock.py` | pinch / double-tap / Ctrl+scroll zoom is blocked while the page still fits 360, 412 and 768px wide screens |
| `python3 tests/browser/dock_flight.py` | Fin's flight to and from the card: gentle start, no overshoot, no size pop or page shift |
| `python3 tests/browser/offline.py` | the service worker caches the shell and, with the network off, the app, hero and Learn pictures still load |

Static checks (no browser): `python3 tests/release-audit.py`, `node tests/personal-learning.test.cjs`, `node tests/vip-academy-static.test.js`.

Known limits: the contrast checker cannot read browser `color-mix()` backgrounds (it reports ~1.2:1 for the cream speech bubble, which is really about 15:1). Not covered: a real phone, Safari/iPhone, real Google sign-in and sync, payments, the camera scan, push reminders and the web fonts (blocked in these runs).
