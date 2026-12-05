# HCI refinements — Allowance Mode and Fin Academy

- Allowance Mode copy now clearly describes a received lump sum and a chosen spending period; it avoids payday/next-payout framing.
- The allowance card makes remaining funds, spending, usage progress, period start/end, and suggested daily pace more legible. Overspending is explicitly shown instead of silently clamping the balance.
- Allowance setup errors are inline and announced; inputs are validated for positive amount, dates, and future received dates.
- The dialog can close by Escape, backdrop, Cancel, or the close control.
- Learn remains visible in Allowance Mode.
- Fin Academy is created and shown only for verified VIP status; it is removed/hidden for non-VIP and VIP status refreshes dynamically.
- Academy progress is reloaded per account UID to avoid stale guest/account progress leaking across account switches.
- Service worker cache version bumped to v84 to ensure updated shell assets are fetched.

## Verification boundary
Static checks and targeted DOM-less logic checks were performed. A real browser interaction/visual test could not be completed in this environment, so visual/runtime behavior remains to be confirmed on-device.
