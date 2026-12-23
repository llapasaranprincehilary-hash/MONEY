# Release check (v12)

Run in headless Chromium with Firebase stubbed and seeded data, from the packaged zip.

## Verified
- App renders and runs with no JavaScript errors on all pages, light and dark, at 360 / 412 / 1024px; no sideways scroll.
- Cold start with a PIN (tests/browser/lock_cold_start.py): lock screen first, nothing on top of it, no 4xx/5xx, unlock -> splash -> dashboard, same-session reload stays unlocked.
- Lock screen (tests/browser/lock_screen.py [port w h theme], 38 checks): landing, keypad sheet, wrong/right PIN, keyboard, lockout, fingerprint link, forgot-PIN round trip, Fin reacts and never covers the wordmark, recovery-answer lockout.
- Fin flight (tests/browser/dock_flight.py): smooth start, no overshoot, exact landing, no size pop or page shift, above the nav, drag still works.
- Fin talks in sequence (tests/browser/fin_talks.py, fin_talks_edge.py): greeting, topics, rests on status, tap for more, hidden numbers stay masked.
- One speech bubble for Fin (tests/browser/one_bubble.py): beside him when docked, travels to his corner on scroll then tucks away, replaced by his own words, page copy when minimized/off/touring.
- Dashboard hero scene: Fin overlaps the card edge by ~12%, bubble sits above the card, 360px, desktop, hidden numbers, violet accent, empty state.
- Wallet and loan interest maths; loan payments (owe vs owed to me) with no double counting; offline start (service worker) including the hero and Learn pictures.
- VIP Academy as a regular user (no entry) and as VIP (10 lessons, sequential unlock, quiz feedback).
- Measured UX audit (overflow, clipped text, tap targets, text size, labels, contrast) at 360 and 412px: no real findings.
- Static: every file referenced by the page exists and is in the offline list; JS parses; release-audit, personal-learning and academy tests pass.

## Not verified
- A real phone or installed app, Safari / iPhone, real Google sign-in and cloud sync, real payments, the camera receipt scan, push reminders, the web fonts (blocked in these runs).
- Jars (tests/browser/goals_jars.py, 47 checks): form, wallet reservation, deposits, daily plan, jar contents (coins vs bills), photo goals, edit/delete/pay out, dashboard shelf, persistence, hostile input.
- Daily allowance (tests/browser/daily_allowance.py, 12 checks): budget vs month-money modes, unpaid bills held back, overspent/over-budget states, jar daily amount, Adjust link.
- Jar layout (tests/browser/goals_layout.py [port w h], 10 checks): card width/amount box/buttons usable at 1280, 390 and 360; nothing spills; labels never blank and break on whole words; unambiguous dates; jars before budget before form; "More" link tap target.
