---
paths:
  - "mobile/lib/**/*.dart"
---

# Mobile UI rules

Users are mostly 50+. Full rules with reasons: `docs/TASARIM_KURALLARI.md` (Part 1: 14 flow rules, Part 2: design system). Read it before changing a screen.

- Text: body ≥ 16sp, labels/captions ≥ 14sp. Use `AppTypography` styles; no `fontSize:` literals below 14. Never clamp `textScaler`.
- Touch targets ≥ 48×48dp; primary button 56dp, secondary 48dp. Every `IconButton` gets a `tooltip` from slang.
- Navigation: bottom navigation with icon + label; no hamburger/drawer; no 3-dot overflow menus (use the bottom toolbar).
- Animations ≤ 200ms with `Curves.easeInOut`; no Lottie, no Hero, no bounce/elastic curves.
- Irreversible actions (delete, mark paid, approve/reject dekont, bulk actions) need a confirmation dialog.
- Every data screen shows loading, error (with a retry button, use `AsyncErrorWidget`) and empty states. An error must never render as the empty state.
- Lists: `ListView.builder` / `SliverList` for data. Back handling: `PopScope`, never `WillPopScope`.
- Money via the shared currency formatter (`₺1.250,50`); dates `dd.MM.yyyy` via `AppDateFormat`, converted to local time.
- Status badges show text + colour, never colour alone. No technical jargon in copy ("dashboard", "sync", "cache", error codes).
- Reuse shared widgets in `lib/shared/widgets/` before writing a new variant (rule 8).
- After `await`, check `mounted` before using `context`.
