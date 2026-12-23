# FINUITY – bug-fix notes

## Data-integrity / logic bugs fixed
1. **Loan payments were one-way.** Logging a "Loan Payment" expense reduced the loan, but editing or deleting that expense never touched the loan again (debt stayed paid off). Expenses now remember `loanId` + `loanApplied`; delete, edit and "↻ Repeat"/Undo keep the loan balance correct (including over-payment clamping and auto-unsettle).
2. **Cloud sync could erase newer data.** If the first cloud read failed (offline start), the app still marked itself "synced" and the next save overwrote the cloud copy with the stale local copy. Pushes are now blocked until a real comparison happened; the first sync is retried on focus / back online.
3. **Failed upload lost its "pending" flag**, letting a later pull overwrite unsaved local changes. Flag is kept until the upload succeeds.
4. **Cloud/backup data was loaded raw.** Missing fields (goals, loans, nextId…), string amounts (`"100"` → string concatenation in totals), duplicate/missing ids (un-removable rows, wrong edits) are now normalised by one `normalizeState()` used for local, cloud and backup loads.
5. **Restore backup merged instead of replaced** (`Object.assign`), leaving stale loans/goals/expenses and a too-low `nextId` (id collisions). Both restore paths now replace the whole state safely.
6. **Dates parsed as UTC** (`new Date("2026-10-01")`): in time zones west of UTC budgets, reports, dashboards, recurring checks and loan due-dates landed on the previous day/month. All use a local `ldate()` now (incl. the Fin pet).
7. **Hard-coded year 2026** for income without a year (charts, CSV, report, backup migration) → current year / entry year.
8. **Startup reminders fired on the login/PIN screen or before cloud data arrived**; now wait until signed-in, unlocked and synced. Auto-logging (recurring/goal auto-save) also waits for the first sync.
9. Goals could be saved with a negative "saved" amount.

## Security / robustness
10. **PIN brute force**: unlimited tries on a 4-digit PIN. Now 5 wrong tries → growing lock-out (30s … ~32 min), applied to unlock and "clear data" PIN prompts.
11. CSV/report/backup downloads: object URL was revoked immediately (can cancel the download in Safari/Firefox) – delayed and anchor attached.
12. Service worker: icon URLs with `?v=2` never matched the cache list, offline deep-links with query strings missed the cache; cache bumped to `v23`.
13. Removed duplicate `getWakeLine` declaration in `pet-dialogue.js`.

Verified with ESLint (no new errors) and jsdom behaviour tests (original fails the loan-payment and offline-sync scenarios; patched passes).

---

## Merge notes (UI build + speed/UX build)

Base = the UI build (light theme, new dashboard, Fin dock, a11y). Ported from the speed/UX build:
- **Faster paint/interaction:** every `transition:all` replaced by the specific properties that actually animate (index.html, learn.css, streak.css, tutorial dots); `.card{contain:content}`; shorter section/progress animations; Google Fonts no longer block first paint.
- **Less work per render:** this month's expenses filtered once and reused for total + category split; repeated `getElementById` calls cached in the dashboard/income/expense renderers; `rerender()` (currency change) uses the coalescing `scheduleRender()`.
- **UX:** mobile tab bar reads Income / Spend / Loans / Wallets / Goals, matching the guided-tour text (the UI build still said Expenses / Balances, so the tour pointed at tabs with different names).

Fixed while merging:
1. **Light theme flashed dark on every load.** The "apply light theme before first paint" script had been pasted inside an HTML comment (dead code). It is now a real script at the start of `<body>`.
2. **Fin's speech bubble was cut off the left edge of the screen** when Fin sits in the dashboard card (and could do the same when dragged near an edge). The bubble now opens down/right when docked, and flips automatically if it would leave the viewport.
3. 320px phones: the card title, action button and expand chevron wrapped onto separate lines; they now stay on one row.
4. Kept the UI build's higher-contrast text colours, the speed build had the older, lower-contrast greys.
5. Service worker cache bumped to `v44` (includes `fin-dock.js` and `a11y.js`); `pet.css`/`pet.js`/`pet-dialogue.js` line endings normalised to LF.

Checked: all JS parses; zero console/page errors on mobile 390px, 320px and desktop 1360px in light and dark; every section renders identically to the UI build on the same data (differential test) and totals reconcile; no horizontal scroll; every file the page loads is in the offline cache.

## Fin on the opening screens
- Fin no longer floats over the "Word for Today" splash or the sign-in / PIN screens (he was covering the "Let's go" button). While one of those screens is up the real Fin is hidden and non-clickable, and a small, non-clickable Fin peeks over the top-left corner of the verse card (ducking and blinking), behind all content; he is anchored to the card so he stays on its corner at any screen size. When the screen closes the real Fin fades back in. (`virtual-pet/fin-ambient.js` + the "fin-ambient" block at the end of `pet.css`; cache bumped to `v45`.)

## Opening screen: the verse is the hero
- Removed the "Good afternoon, Rey - here's your finances for today" line (the dashboard already greets you by name).
- Verse / tip text is now the largest thing on the screen (19-25px, scales with the phone), in a wider, softer card; the logo, title and subtitle are smaller so they support instead of compete. Spacing is symmetrical (equal left/right margins, content vertically centred). Cache bumped to `v47`.

## Opening screen: design pass
One centre axis, one focal point (the verse), 8px rhythm. Brand row -> card (Fin peeks over its top edge, centred) -> full-width button -> date.
- Verse and its reference are grouped and centred together (they used to drift apart on short verses); the card keeps a steady height so the button never jumps when the verse changes.
- "Word for Today / Money tip" tabs never wrap onto two lines; tip sources are sentence case instead of forced caps.
- Auto-advance progress is a short inset line instead of a sliver riding the card's rounded corner.
- Button matches the card's width and uses white-on-green text for readable contrast.
- Block sits slightly above true centre (optical centring). Cache `v49`.

---

## Final merge: UI build (v5) + speed build (fixed-final)

Base = the UI build (new dashboard, Fin dock, a11y, light theme). Ported from the speed build:
- **Partial rendering.** After one action only what changed is rebuilt instead of all 9 sections
  (`renderAfterExpense/Income/Loan/Goal/Wallet/Budget/Settings/Hide`, `_schedulePartial`, page-aware `show()`).
- **Faster, tokenised motion.** `--tr-enter/spring/exit/micro` tokens and the shorter section/modal/progress
  animations (20 CSS lines; timing properties only, verified line-by-line - no colours/layout touched).
- Cached repeated `getElementById` lookups (`exp-search`, `budget-input`).

Bugs found in the speed build's partial-render code and fixed while merging:
1. **Streak never advanced on logging**, `FinStreak.tick()` was only called by the full render. Now part of every partial render.
2. **Dashboard Learn card / insights went stale** (`FinLearn.render()` was skipped). Fixed.
3. **Guest "not backed up" sheet could not trigger** after adding entries (`renderGuestBanner` skipped). Fixed.
4. **Goals badge in the nav stayed wrong** after adding/removing a goal (`updateBadges` skipped). Fixed.
5. **Visible page could go stale**: goals read expenses/budget, settling a loan adds an income row, wallet removal
   touches loans. Rule added: the page on screen is always refreshed too; every other page is rebuilt by `show()` when opened.
6. **Pages with no partial mapping** (Export) and navigating in the same frame as an action fall back to / stay correct via a full render.
7. A queued partial render no longer leaves stale entries behind after a full render.
8. Extra speed: list pages that are not on screen (Expenses/Income/Loans/Goals/Settings) are not rebuilt by partial renders.

Kept from the UI build: new dashboard, Fin dock/ambient, a11y.js, high-contrast colours, light-theme-first-paint fix,
manifest colours. Service worker cache bumped to `v50`.

Verification (headless Chromium, Firebase stubbed, seeded data): 32 checks. After every action (expense, income, goal, budget,
loan add/settle, hide balances, Export page, same-frame navigation) the visible page is identical to a full `render()`, and every
page opened afterwards is identical to a full render; badges update; no console/page errors; no horizontal scroll at 390px/320px;
`addExpense` makes zero full `render()` calls. ESLint: no new findings vs. either source build. All files are in the offline cache list.

---

## VIP update merged (MONEY-final-vip)

Added from the VIP build: VIP plan + free-plan limits (`vip.js`/`vip.css`), Fin's week - levels, XP, weekly challenges, recap, reminders
(`life.js`/`life.css`), receipt scanner as a VIP perk with 3 free tries (`scan.js`/`scan.css`), badge tiers + streak freezes + secret badges
(`streak.js`), public Terms / Privacy / Refund pages with one shared text source (`legal-data.js`, `terms.html`, `privacy.html`,
`refund-policy.html`, legal version 3.0 - every user is asked to accept again), payments backend (`backend/`), deploy and legal checklists.
Service worker: `v51`, new files cached, plus the VIP build's background reminder.

How it was merged: the VIP build was made before the speed and UI work, so only its real changes were ported, never its older copies of shared
files (its `index.html`/`learn.css`/`streak.css` would have undone the faster transitions and the new dashboard).

Problems found and fixed while merging:
1. **Data-loss risk between the speed build and VIP.** The speed build delayed writing to storage by 300 ms; VIP's limit guard treats the stored copy as
   "last good copy" and rolls back to it when a change crosses a free-plan limit - so a rollback could silently drop edits made in the last
   300 ms. `save()` now writes storage immediately (cloud push stays debounced).
2. **Partial renders skipped the VIP/Fin's week cards.** `render()` calls `FinLife.tick()` and `FinVip.tick()`; the speed build's partial renders
   would have left the Fin's week card, the VIP card and the wallet meter stale. They are now part of every partial render.
3. `app.js` was dropped from the offline cache list by the VIP service worker (its script was inline there). Restored.
4. New scripts are `defer`red so they still load after the deferred Fin pet scripts, in the VIP build's order.
5. "Fin's week" sits in the new dashboard flow just above the Learn card; the VIP wallet meter is on Balances and the VIP card in Settings.

Verification: the 32 regression checks above (now 33, incl. count-up animation settling on the true balance) plus 17 VIP checks: Fin's week / VIP / streak
cards render, logging awards XP, storage is written immediately, a 7th wallet and a over-limit amount are blocked and rolled back **without losing the entry saved
just before**, upgrade sheet opens, receipt scan opens its sheet, terms/privacy/refund pages render, no console errors. Payments run in demo
mode until `backend/SETUP-PAYMENTS.md` is followed.

---

## Edge-case audit (after the VIP merge)

Checked and fine: local-date handling around midnight in Manila (UTC+8), Los Angeles (UTC-8) and Auckland (UTC+13) - today(), streak, Fin's week
and expense dates agree; income/goal/loan inputs of `''`, `0`, `-5`, `abc`, `NaN`, `Infinity`, huge numbers are rejected; HTML/script in
descriptions, notes, loan and goal names is escaped, and names with quotes keep working buttons; entries pointing at a deleted wallet do not crash;
an over-limit account (VIP expired) can still edit and delete but not grow; restoring a big backup on the free plan sticks; double-clicking
Add Expense logs once; hidden balances show no digits and unhide to the right total; XP, streak and entries survive a reload; wallet math is
rounded to centavos at every update; streak freezes only fire for exactly two missed days after a 3+ day streak and respect the cap.

Fixed: amounts typed with more than 2 decimals were stored as typed (0.004 saved as a "₱0.00" entry; 12.345 drifted from the wallet's rounded balance).
All amount inputs (income, expense, loan, goal, budget, loan payment, add-to-goal, wallet balance, and their edit forms) now round to whole
centavos before validation, so 0.004 is rejected and 12.345 becomes 12.35.

Known small quirk (left as designed): "days logged" totals count the two days a streak freeze covered.

---

## Design pass, triad colour, Bills first (this release)

**Look and feel**
- One triad of colours, driven by Settings > Appearance. The accent you pick is the "main" colour; the app adds two more 120 degrees
  around the colour wheel at the same perceived lightness (OKLCH, `applyTriad()` in app.js). Roles are fixed: main = yours / progress / buttons,
  calm = bills and money owed to you, careful = spending, overdue, over budget. Amber, purple and teal are gone; every old colour name now points
  at the triad. Appearance shows a live preview of the three.
- Warm neutrals (charcoal / paper) instead of cold black and grey. Inter for the interface; a soft serif (Fraunces) only for personal moments
  (greeting, the big number, card names). Sora is no longer loaded (one less font request).
- Flat surfaces with hairlines instead of glows and coloured outlines. The Fin's week card is a calm checklist with a level ring (the ring is the XP meter).
- "Test your money know-how" is a full banner with an original illustration (piggy bank, graduation cap, coin, quiz sheet). It uses the triad, so it
  follows Appearance. After the quiz it becomes a smaller card in the same style.
- Toasts sit above the bottom bar instead of on top of it. No more Android tap-highlight square on the eye button.

**Bills first (new)**
- Add bills (name, amount, due day, wallet). "Left to spend" becomes "Yours to spend, after bills": income - everything logged - bills still to pay.
- Pizza chart: bills are slices, paid ones ghosted, overdue in the careful colour, the rest is yours. Plus a plain equation under it.
- Mark paid logs a real expense, takes the money from the bill's wallet, and does not change "yours". Deleting that expense un-pays the bill.
  Logging the same name by hand (e.g. "Wi-Fi") also counts as paid, so nothing is counted twice.
- Import from your recurring expenses in one tap. Month rollover resets automatically.

**Hide numbers (rebuilt)**
- Hiding is now a CSS crossfade to bullets: no re-render, no flash, no layout jump. Everything on Home is covered (left to spend, income, spent,
  balance, wallets, owed, recent, Bills first, Fin's speech) and screen readers skip hidden amounts.
- Fin's dialogue, the coach and the VIP meter no longer say amounts out loud while numbers are hidden.

**Bugs fixed along the way**
1. First screen could paint before the deferred scripts (Fin's week, VIP, Bills) loaded and stay incomplete. The app now renders once more when all have loaded.
2. A full re-render fired 3.5 s after every launch (it rebuilt the dashboard mid-use). Removed; the add-ons are attached once instead.
3. One-tap repeat chips and the Automation card were only refreshed by full renders; partial renders now refresh them on their pages.
4. Hidden bullets were painted transparent (inherited text-fill); fixed and covered by a test that checks the paint colour.

**Verification** (headless Chromium, Firebase stubbed): 33 regression + 17 VIP + 26 edge-case + 13 hide-numbers + 39 Bills-first checks, all passing.
The hide-numbers test scans every amount, aria-label, title and Fin bubble on Home and Balances for leaks. Not covered: real Google sign-in and sync,
real payments, camera scan, background reminders, real phones.

### Learn banner v2 (Home)
The "Test your money know-how" card is now a hero banner in the style of an app-onboarding screen, at about the same size as the old pig banner
(about 420px tall on a phone): a bamboo alkansya (the traditional Filipino coin bank) with a face and a coin dropping into the slot, in a soft frame, four floating tilted lesson cards (Budgeting 101, Save First, Smart Spending,
Money Safety, the real lessons), the headline "Money for every you.", step dots and a full-width pill with an arrow. Colours are the triad,
so it follows Settings > Appearance. The whole banner is one keyboard-reachable button that starts the Starter Quiz; the cards are decorative.
After the quiz it turns into the smaller "For you today" lesson card. Side-by-side layout on desktop. Cache is now `v53`.

### Merge v4 (learn hero + Learning polish + design-chat features)
- Cash on Hand card uses the supplied hand-and-money icon (FinArt.handMoney in icons.js).
- Learning polish merged from "FINAL (3)": friendlier coach-tip copy, lesson check shows the lesson title, wrong answers dim,
  feedback has an icon + label, and lesson results list every question with the right answer. Two fixes on top of that file:
  the lesson result now actually carries the questions/answers (it was dropped, so the review never showed), and the review
  styles are scoped so they no longer collide with the starter-quiz review rows.
- Quiz right/wrong colours now come from the triad (accent / "careful") instead of fixed green/red.
- Lesson buttons use --on-accent so the text is readable on the light theme.
- Weekly challenge wording, the no-spend button ("Mark as no-spend day") and the reminder notification text were aligned.
- Everything from the earlier merge stays (wallet chip + type emblems, mini wallets, owed cards, expense pie, collapsible loans, Fin fold).
- Cache is now `v64`.

### Merge v5 (bamboo alkansya)
- Learn hero art is now the bamboo alkansya (from the alkansya build). Its colours come from the accent, so it follows Settings > Appearance.
- The hand-and-money icon stays on the Cash on Hand card. To use it in the hero instead, swap `ART_ALKANSYA` for `FinArt.handMoney()` in learn.js (dl-frame).
- Frame is a light card behind the art so the bamboo reads on both themes. Cache is now `v65`.

### Merge v6 (smaller card icons)
- On the full wallet cards the metal chip, contactless waves, wallet illustration, cash badge and the other type symbols are about 30% smaller. Cache is now `v66`.

### Merge v7 (interest on wallets and loans)
- Wallets can have an annual interest / yield rate (daily, monthly, quarterly or annual). Interest is credited to the balance and logged as income.
  The rate shows next to "Updated" on the card. Credit cards are skipped.
- Loans can have an interest rate and how often it is applied (daily to annual). It compounds, shows as a badge on the loan, and the loan
  keeps its own interest history. "Make a payment" (or "Record payment received" for money owed to you) and "Adjust" replace Add/Deduct.
- The engine runs on app start after sync. It uses the last-accrual date, so it never double-charges, and changing a rate does not back-charge.
- Fixes made while merging the interest update:
  - `mtConfirm` now accepts `{rawHtml, wide, confirmLabel, cancelLabel}`. Without it the payment and adjust forms showed raw HTML and failed
    with "Enter a valid amount". Plain confirms are unchanged.
  - A payment on a loan someone owes YOU now adds money to the wallet and is logged as income (it used to deduct from the wallet and log an expense).
  - Loan interest is no longer logged as an expense. It only grows the balance; logging it too made the payoff count twice. It is kept in the loan's history.
  - A payment larger than the balance is capped at the balance.
- Cache is now `v67`.

### Merge v8 (top bar / status bar colour)
- From MONEY-FINAL (6): the top bar is now almost solid (97%) and a same-colour strip covers the notch area, so the phone's status bar and the
  top bar read as one piece and page content no longer shows through. The patch hard-coded the old cool-black/white colours, so it was
  adapted to this build's warm palette: everything now follows the real page background (`--bg`).
- `syncThemeColor()` sets the status-bar colour (meta theme-color) from `--bg` for every theme and accent. Before, switching light/dark while a
  custom accent was set left the old colour in place.
- `manifest.json` theme_color / background_color were still the old light grey (#f0f0ed); now #f6f2ea, matching the real default background.
- A tiny script in the head sets the dark status bar before first paint, so dark-theme users no longer get a light flash at launch.
- Cache is now `v68`.

### Merge v9 (Learn page redesign)
- From MONEY-FINAL (7): the Learn page home is a calmer layout: a level strip with progress, one pinned "from your numbers" insight, the quiz banner,
  topic filter chips and a lesson shelf (icon, title, one-line intro, minutes or done score). Lessons now carry a `topic`.
- Kept the notice that quiz scores are saved to the account and may be used, without your name, in school research. The update had dropped that
  sentence, and it is not stated anywhere else in the app or the legal pages.
- Selected filter chip text uses `--on-accent` (it was dark on the dark-green accent in the light theme).
- Heads-up (design, not changed): each topic has exactly one lesson, so a filter chip shows a single lesson. Chips only become useful with more lessons per topic.
- The insight list was cut from three to one pinned insight; the "Try it in FINUITY" shortcut still appears when a lesson ends.
- Cache is now `v69`.

### Merge v10 (Learn pictures)
- From MONEY-FINAL (8): `learn-images.js` holds 10 embedded JPEGs (one per lesson, 400x220, and 3 hero backgrounds, 1200x360). Lessons show their picture
  instead of an icon, and the Learn page has a picture banner with 3 dots to switch it (remembered in `finLearnBg`). Images are decorative (empty alt).
- Fixes made while merging:
  - `learn-images.js` was missing from the service worker's precache list, so Learn pictures would not have worked offline. Added.
  - Reading `localStorage` at the top of learn.js was unguarded: where storage is blocked (some private modes) the whole Learn module failed to load.
    Now wrapped; the picture falls back to the first one.
  - The 7px switcher dots were too small to tap; they now have a ~26px tap target, are real buttons with `aria-pressed`, and switching swaps the image in
    place instead of re-rendering the page.
- Heads-up on the pictures themselves: they look like stock/web images, so make sure you have the right to use them. `bg3` has a caption baked into the
  image that is already cut off at the bottom of the file, and text inside a picture cannot be translated or recoloured. To drop it, remove `'bg3'` from
  `LEARN_BG_KEYS` at the bottom of learn-images.js.
- Cache is now `v70`.

### Merge v11 (pizza chart + consistency pass)
- Pizza chart: the amount in the middle was clipped ("₱2,106.2…") because a fixed 21px number was drawn in a 74-unit hub. The hub is bigger, the centre
  shows a compact figure (₱2,106 / ₱21.6k / ₱1.2M; the exact amount is still in the equation below), and the font size is estimated from the text then
  measured and refitted (also after web fonts load). Tested with: -2,106.29, a ₱1.2M deficit, millions, tiny, positive, zero income.
- Added `consistency.css` (loaded last): one scale for type, radius, spacing, motion, touch size and focus instead of a different value per screen.
  - Colour: the grey text colours failed WCAG on several surfaces (light tertiary grey as low as 3.7:1). `--muted` / `--muted2` are fixed at the source.
  - Type floor: nothing below 11px (it was 9 to 10.5px in ~25 places, including inline styles in app.js).
  - Radius: three levels (22 page cards, 18 tiles, 14 mini parts). Before: 16/18/22/28 mixed, even for the same `.card`.
  - Spacing: every card on the dashboard is exactly 16px apart (was 12, 14, 16 and two accidental 28s).
  - Touch targets: pills, chips and buttons at least 36px; small round buttons keep their look but get a 44px hit area.
  - Motion: 24 different transition durations are now 4 (.12 / .18 / .28 / .5s), press feedback and a single focus ring, and reduced-motion is honoured.
  - Fit: the Income / Spend / Loans / Wallets / Goals tab row hung 4px off each side on 360px phones; Export buttons no longer clip.
- Removed a leftover light-theme rule that forced the old amber colour onto Food badges (it clashed with the triad and failed contrast).
- The restore-backup file input now has an accessible name.
- Cache is now `v71`.
- Type scale snapped to one set: fractional sizes (9.5, 10.5, 11.5, 12.5, 13.5, 14.5, 15.5) and the stray 17 / 19 / 21 now use 11, 12, 13, 14, 15, 16, 18, 20
  (184 declarations across the CSS, index.html and inline styles; the printed-report stylesheet is a separate paper document and was left as is).
- Bill rows: the bill name wraps to two lines and the due text wraps, instead of ending in "..." (for example "Overdue since the 5...").

## v72 — Prevent unauthenticated dashboard flash
- Added a first-paint auth-pending gate and branded loading screen.
- The app shell remains hidden until Firebase auth resolves and a login, terms, onboarding, PIN, or authenticated destination is ready.
- Removed the gate from auth destination handlers and authenticated app entry.
- Bumped service-worker cache to v72.

## v13 tutorial visual refresh
- Replaced emoji-only tutorial slide art with three cohesive teal/cream/coral finance illustrations.
- Tutorial slides now display a large illustrated hero panel above the copy, with responsive cropping.
- Service-worker cache bumped to v73 and new illustration assets precached.


## v14 — Allowance Mode (student lump-sum pacing)
- Added a dashboard Allowance Mode card for lump-sum students.
- Users can set allowance amount, received date, next payout date, and a label.
- Calculates remaining allowance after expenses logged during the allowance period and a safe daily pace through payout day.
- Added a shareable survival-card text flow using native Share when supported, with clipboard fallback.
- New allowance state is normalized for older accounts/backups; service-worker cache bumped to v74.
- Static syntax and archive checks completed; browser runtime not tested.

## v16 release audit refinements (v77 shell cache)
- Personalized savings lesson now appears only when actual savings-related signals (savings rate or cash coverage) are present; a missing savings goal alone no longer makes an empty account appear to have a savings problem.
- Personalized category lessons now use the app's category display labels where available instead of raw internal keys.
- Static audit and scenario harness added during final release review; browser runtime could not be exercised in this environment because Chromium navigation was blocked by administrator policy.

## v16 first-run Fin companion refinement (v79 shell cache)
- New-account dashboard copy is more friend/coach-like and invites the user to begin with either income or an expense, with direct action buttons in Fin's primary dashboard speech bubble.
- Suppressed the separate floating dashboard onboarding bubble for accounts with no income and no expenses, avoiding duplicate/overlapping Fin messages.
- Refined the dashboard bubble shape and shadow and styled the first-step buttons for keyboard focus and mobile wrapping.
- Existing dock peek animation remains the minimized companion behavior; reduced-motion remains respected.
- Added a focused first-run static audit. Syntax and static checks passed; live browser interaction was not verified.

## v16 VIP Academy foundation (v80 shell cache)
- Added Fin Academy as a discoverable feature in the existing Learn page.
- Added two course modules based on the uploaded IS313 Financial Management PDFs: Module 1 Financial Management Foundations and Module 2 Financial Markets & Institutions (10 lessons total).
- Implemented lesson reading sections, one-question knowledge checks with feedback, sequential lesson unlocks for VIP, and one free preview lesson for non-VIP users.
- Added device-local progress tracking per signed-in UID (or guest), 50 XP per completed lesson, and module/overall completion indicators.
- Added responsive layouts and reduced reliance on external resources; service-worker shell cache bumped to v80.
- Static syntax, content, reference, and package checks performed. Real-browser runtime testing remains outstanding.

## Fin dashboard reference + minimized peek (Nov 21, 2026)
- Added `fin-dashboard-reference.css` to reproduce the approved dashboard layout: green wave behind the snapshot row, pixel Fin partially tucked behind the card, and a warm outlined speech bubble.
- Kept the existing dashboard message data-driven; the approved layout does not replace financial messaging with a static phrase.
- Restored the minimized Fin sprite peek above the `Fin` tab instead of leaving a plain green-dot pill; clone SVG uses a distinct ID to avoid duplicate `#fin-sprite` IDs.
- Added the CSS to the app shell precache and bumped the service-worker cache to v81.
- Static checks passed; local Chromium visual screenshot attempt was blocked by the environment and timed out, so visual runtime verification remains unconfirmed.


## 2026-11-21 — Allowance mode and VIP Academy visibility
- Allowance mode copy now describes an allowance period (received date / period end), not a salary-style payout.
- Dashboard Learn card remains visible in Allowance mode.
- Fin Academy entry and section are VIP-gated; free accounts do not see them. Academy initialization retries briefly while VIP entitlement loads.
- Service worker cache version bumped to v83.

### Merge v12 (dashboard hero scene + the HCI / Allowance / Academy update, reviewed)
- Dashboard hero rebuilt to match the approved reference: wave greeting, a soft sage hill (SVG, follows the accent), Fin peeking over the card
  (his lower 12% is tucked behind it so his own little hands rest on the edge), a cream speech bubble with a dark-green outline, a tail and sparkles,
  then a clean card: label + progress bar on the left, amount and "of {income}" on the right, a hairline, Income | Spent, and the "where it went" line.
  No income yet: the card shows a "+ Add income" button and "Or log your first expense". Colours come from theme variables; works in light, dark and any accent.
  The earlier attempt in the HCI zip (`fin-dashboard-reference.css`) was written without being able to open a browser; it layered a flat blob over the bubble and was removed.
- `fin-dock.js` marks the hero slot `has-fin` while Fin is docked (and clears it when minimized). The "Lv" chip is hidden while he is docked (his level is in Fin's week).
- Reviewed and kept from the HCI zip: Allowance Mode (lump sum over a period; daily pace, remaining, overspend message), the mode switch, VIP Academy,
  personalised lesson cards, the tutorial pictures. Tested: valid and invalid input, spending changes the pace, expenses before the period are ignored, overspend.
- Bugs found in that zip and fixed:
  - VIP Academy crashed on first draw (`$ is not defined` in vip-academy.js).
  - Personalised lesson cards used undefined variables (`--card`, `--line`) and hard-coded greens: white cards with light text in dark mode.
  - The Allowance form's "Period ends" date field overflowed the dialog on phones.
  - "Open Academy" was dark text on the dark-green accent (3:1); now uses `--on-accent`. Close and setup buttons are at least 40px.
  - The Academy hero was hard-coded green (ignored the accent); it now follows it.
  - Loading screen: added a 6 second safety net so the app is never left hidden if sign-in is slow.
  - "1 expense entries" wording. An undefined `--text2` in the loan history (mine from v7).
  - Sizes below 11px in the new files; Fin's "Lv" chip was 9px.
- `tests/`: removed `fin-first-run-audit.py` (it only checked that old strings existed); kept the other three; added `tests/browser/` (regression, UX audit, offline) with a README.
- Cache is now `v90`.

### Review pass v13 (static audit; no browser was available, so nothing here was visually verified)
- Loan and wallet interest: `lastAccrual` was saved with `toISOString()` (UTC), so in UTC+8 it moved one day earlier on every accrual and interest could be charged early. It now uses the local date (`today(date)`).
- Fin's Data Bank: "last month" used a UTC date and picked the wrong month between midnight and 8 AM in the Philippines; "last 7 days" had the same UTC mix. Both now use local dates.
- Accessibility: removed `maximum-scale=1.0, user-scalable=no` from the viewport (pinch-zoom was blocked). Touch inputs are forced to 16px (consistency.css) so iOS does not auto-zoom into fields.
- Text under 11px raised to 11px: menu label, chart labels, snapshot label, onboarding tag, streak tier / new badge.
- Six buttons used fixed dark text on the accent colour; they now use `--on-accent`, so they stay readable on any accent.
- Bottom sheet height uses `100dvh` so it is not cut off by mobile browser bars.
- sw.js cache bumped to v91.

### v15 FINAL: merge of v14 (data safety + update pack) and the v15 loader, plus audit fixes
- Base is v14 (cloud-sync safety patches in `app.js`, interest calculator, PIN/login art) with the v15 loading screen merged in. Old loader CSS was removed from `hero-scene.css` so no stray progress bar renders under the new animation.
- **Interest calculator:** the default loan result showed "undefined" as its headline; loan payments used `(1+r)^(1/n)-1` instead of the standard `r/n` (understated payments, inconsistent with Savings/Investment); investments with a ₱0 start were rejected even with a recurring contribution. All three fixed and checked against independently computed values.
- **Security:** `showActionScene` built HTML from the download filename (script injection); now escaped.
- **Dialog behaviour:** Escape no longer unlocks page scroll under other dialogs; scroll-lock is restored to its previous value; focus is trapped inside the calculator and returned to the opener; button group no longer uses `role=tablist`; the observer is frame-throttled and re-mounts the launch button if the Learn page is rebuilt.
- **Missing CSS added** (the update pack shipped markup with no styles): login layout (compact art on phones so Login/Sign Up stay on screen, two columns on desktop), sign-out/download overlay (previously always visible as raw text), payment-method chips, tap feedback.
- **Accessibility:** 63 form `<label>`s now point to their fields (`for=`), so screen readers announce them and tapping a label focuses the field; recurring-expense checkbox has an `aria-label`.
- Calculator result card is sticky so the answer stays visible while editing on phones.
- sw.js cache v97.

### Allowance Mode removed (it duplicated the normal dashboard as a second "mode")
- Deleted `allowance.js` / `allowance.css`, the header "Normal mode" pill, the dashboard Allowance card slot, their script/CSS links and service-worker entries (cache v97).
- `normalizeState` now strips the old `allowance` and `dashboardMode` fields, so existing saves, backups and cloud copies load cleanly with no other data touched (verified).
- Removed the Allowance dialog from the UX audit and offline checks; updated RELEASE-CHECK.md. The Daily Budget meter and the pocket-money examples in lessons are unrelated and unchanged. (`BUGFIXES-HCI-ALLOWANCE-ACADEMY.md` is kept as history only.)

### One bubble for Fin (docking)
- **Problem:** Fin had two text boxes. The dashboard message ("You're on pace...") was page content, so when Fin glided to his corner on scroll the words stayed behind alone; and his own bubble opened *below* him when docked, on top of the balance, while the hero message was still showing.
- **Now one bubble belongs to Fin** (`virtual-pet/fin-dock.js`, `pet.css`): docked, the message sits beside him exactly where the page copy is (measured, pixel-exact); when he glides to his corner it travels with him, stays 7 s, then tucks away (tap to dismiss earlier); back on the card it returns. If Fin says something else (tip, reply, menu) that takes the same spot with the same cream look and the message steps aside, so there is never more than one. A tall menu that would poke off the top opens below him instead.
- The page's own copy stays in the layout (invisible, still read by screen readers) as the fallback when Fin is minimized, switched off, or the tour is running.
- Guarded against self-triggering update loops (change-only class edits + discarded self-generated mutation records); reduced-motion users get no hold delay or glide.
- New test `tests/browser/one_bubble.py` covers all of the above. sw.js cache v98.

### Fin talks (greeting + topics) and a privacy fix
- **Fin speaks the greeting and moves from topic to topic like a person**, instead of a static line. `renderDash()` builds his lines from real data (English or Tagalog): greeting (time of day, your name, a weekday touch) -> where your month stands -> a bill that is due/overdue -> a loan due within a week -> your streak -> your closest goal -> where the money went (`<template class="snap-lines">` inside `.snap-say`). `fin-dock.js` plays a short run (greeting, status, up to two topics) when you open the dashboard, with a "typing" beat between topics, then rests on the month's status. Tap his bubble to hear the next topic. It only runs once per ~25 minutes per session, only while you can see him on the card, and it waits whenever he says something else, the splash covers the app, or the tab is hidden.
- The page's big "Good morning" heading steps aside while Fin says it (kept for screen readers; it returns when Fin is minimized, off, or touring).
- Reduced motion: no auto-advance, no typing animation; tapping still gives the next topic.
- **Privacy fix:** the previous traveling bubble copied plain text, so amounts were visible in it while "hide numbers" was on. It now copies the masked markup, so hidden stays hidden (tested).
- New tests: `tests/browser/fin_talks.py`, `tests/browser/fin_talks_edge.py`. sw.js cache v99.

### Fin's flight to/from the card rebuilt (laggy + "blink"), plus two design fixes
- **Why it lagged and blinked:** the glide was a CSS transition on left/top with an overshoot curve (`cubic-bezier(.34,1.3,.5,1)`). The card moves with your scroll, and a CSS transition restarts every time its target changes, so Fin *chased* the card (distance shrank ~1/3 per frame), lurched 84px on the first frame, overshot and snapped; the card's hands and his bubble popped in at take-off while he was still ~600px away.
- **Now** (`virtual-pet/fin-dock.js`): a JS tween re-aims at the card's current position every frame; ease-in-out (no overshoot); flight time scales with distance (380-680 ms); his size grows/shrinks smoothly between his corner size and the card's `--fin-dock` size during the flight; the card's hands, the docked look and his bubble apply only after he lands. First-frame step 84px -> 1.4px, overshoot frames 2 -> 0.
- **Page jump fixed:** the code used to overwrite `#fin-slot`'s size with Fin's *current* size, so landing grew the slot 64 -> 104px and shifted the page 40px. The slot is no longer touched (its CSS size is right).
- **Perf:** the corner position was recomputed (parsing localStorage, scanning keys) on every scroll frame while he was away; now cached. Reads are batched before writes; colours, CSS variables, bubble text and fit checks are cached/changed-only. A one-frame re-read follows any layout-moving change, and a settle pass runs 140 ms after scrolling stops.
- **Fin no longer covers the Profile tab:** his resting corner (before you ever drag him) sits above the bottom nav on phones, as pet.css intended (the dock fallback ignored the nav; a `position:fixed` element reports `offsetParent === null`, so the nav check uses computed style).
- **Expenses card header:** at 361-430px (every standard phone, e.g. 390) the expand chevron wrapped onto its own line under the "Scan Receipt" pill; the title wrapped at 360. Title, pill and chevron now stay on one row (`ux.css`).
- New test `tests/browser/dock_flight.py` (17 checks: gentle start, speed cap, no overshoot, exact landing, size/page never pop or shift, classes after landing, rests above the nav, dragging still sticks). sw.js cache v100.

### New lock screen (PIN unlock), in the style of a wallet app's login
- **Flow:** brand landing (FINUITY logo + wordmark, a lime account pill "Hi, <name>" with your initial, Fin among the bamboo on a glass ring) -> big white **PIN Login** tile -> keypad sheet (4 ring dots + large plain numerals, soft round press highlight). On wide screens the sheet is a centred card. Links: Use fingerprint (only if enrolled) and Forgot PIN?, plus the app version. The landing keeps the same deep-green look in light and dark (it is a brand moment); the keypad sheet follows the theme.
- **Nothing about the security logic changed:** same `pinKey` / `pinBackspace` / hashing / lockout / biometric / forgot-PIN code and ids. New: `openPinSheet()` / `closePinSheet()` (closing wipes anything typed). If you are locked out the sheet opens by itself and says why. Physical keyboard: digits open the sheet and type, Backspace deletes, Esc closes. Keys are now real `role="button"` with labels and keyboard activation; the sheet is a labelled dialog.
- The shared auth overlay's black "letterbox bars" intro is disabled for this screen only (it would flash bars on every unlock); a soft staggered fade-up replaces it. Removed the old dark-card `.fin-pin-screen` styling.
- The same plain-numeral keypad now styles the PIN setup/confirm and sign-up PIN steps for consistency.
- The mascot art is reused from the login screen with its gradient ids renamed (no duplicate ids).
- New tests `tests/browser/lock_cold_start.py` (real startup path, 11 checks) and `tests/browser/lock_screen.py` (23 checks: landing, sheet, wrong/right PIN, keyboard, lockout, fingerprint link, forgot-PIN round trip, a11y attributes, duplicate ids, shared keypad). sw.js cache v101.

### Seasonal lock screen: the bamboo Christmas tree
- The supplied bamboo-tree photo is the lock screen's background from **Dec 1 to Jan 6** (automatic; `finLockSeason()` in `app.js`), then the regular green look returns by itself. Force either way with `localStorage.finLockSeason = 'on' | 'off'` (or `window.FIN_LOCK_SEASON`).
- The photo was cropped (it had screenshot margins) and optimised: 2.5 MB PNG -> **41 KB** `bamboo-tree.webp` (1000 px wide), added to the offline file list (cache v102) and verified to load with the network off.
- Placement: under the account pill, fading to nothing on its top and both sides (explicit masks, sized to the picture) so there is no visible panel on any screen shape; the "PIN Login" tile overlaps the tree's stand; a soft dark gradient keeps the white links readable (contrast checked).
- In this look Fin loses his bamboo stalks, is cropped tight (`fitLockArt()`) and stands on the floor beside the tile. On very short screens (<620px high) he is hidden to keep things uncluttered.
- Tests: `lock_screen.py` now 30 checks (exact date window, off/on looks, image really loads, Fin layout, text contrast); `offline.py` now asserts the tree image loads offline.

### Lock screen v3: drawn tree + a Fin who reacts (changes made in the "FINUITY-updated" build, reviewed and tested here)
- **Look:** the photo tree is replaced by a drawn glowing line-art Christmas tree (`lock-tree.svg`) with ornaments and gifts; the lockup reads "Merry FINUITY" with a big lime pill; a bigger "PIN Login" tile. Still automatic Dec 1 - Jan 6 (`finLockSeason()`); outside the season the regular green screen returns. (`bamboo-tree.webp` from the previous version is no longer used or cached and can be deleted.)
- **Fin on the lock screen** (`lock-fin.js`, new): the pixel sprite peeks from behind the tile, **covers his eyes while you type**, looks sad on a wrong PIN, blinks; a second Fin sits on top of the keypad sheet. `pet.js` exposes `window.finSpriteMarkup` for it. Fin's floating pet is hidden while the lock screen is up.
- **Security:** the recovery-question step now has a guess limit (`finAnswerLock`, same escalating lockout as the PIN) so the answer cannot be brute-forced; a verification still pending when you close the keypad is cancelled (`pinTimer`) and Backspace is ignored while a PIN is being checked (race fixes).
- **Fixes added in this review:** (1) the peeking Fin could sit on top of the logo/wordmark on short screens: he now uses only the free space, shrinks to fit, and steps aside if there is too little; (2) a *correct* recovery answer now clears earlier typos from the failure count; (3) `lock-fin.js` no longer polls forever if the sprite is missing and no longer runs its blink timer while the lock screen is hidden.
- **Tests:** `lock_screen.py` (now 38 checks) adds Fin-covers-eyes / sad-on-wrong-PIN / not-over-the-wordmark and the recovery lockout (5 wrong answers lock, even the right answer is refused while locked, a correct answer clears earlier typos). The overlap and counter checks were run against the original code first and fail there. sw.js cache v103.

### Final review of the jars build
- **"You can spend today" now holds back unpaid bills in budget mode** (same "bills first" rule as the hero number above it). Before, a ₱9,000 budget with ₱5,300 of unpaid bills still said you could spend ~₱450 a day while the hero said you were over; the footer now reads "From your ₱X budget · after ₱Y of bills". The test was extended (it fails on the old maths, passes on the new) and made robust to the last day of the month.
- sw.js cache v112.
- **Goals page on laptops/desktops:** the page-wide grid made jar columns as narrow as 220px, so each card (a jar *beside* its details) was crushed: amount box 30px, Add button 26px, text spilling out. Jar cards now need ~340px (one column on phones, two or more on wide screens), the amount box has a floor, and `tests/browser/goals_layout.py` checks it at 1280, 390 and 360 wide.
- **Goals page order:** jars first, then the monthly budget, then the add form (a returning user no longer scrolls past a long form to reach their jars). The dashboard's "New jar" tile still opens the form.
- Jar labels break on whole words ("TRIP TO", not "TRIP TO S"), dates read "Feb 19, 2027" instead of 02/19/27, and the dashboard "More >" link is a comfortable tap target. (A helper I first named `short` was silently overridden by an existing function of that name and blanked every label: renamed `jarLabel`, and the test now requires every label to be non-empty.)
- sw.js cache v113.
