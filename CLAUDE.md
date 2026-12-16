# AidatPanel

Dues (aidat) management platform for Turkish apartment and site managers and their residents (many 50+).
Flutter mobile app + Node/Express/Prisma API, plus an EJS admin panel and a static landing site. Product and domain: `CONTEXT.md`.

@PROGRESS.md

## Working agreement

- Talk to the user in Turkish. Write CLAUDE.md files and `.claude/rules/` in English; all other docs in Turkish.
- Ask as little as possible. Decide reversible things yourself and log assumptions in PROGRESS.md.
- Ask before radical changes: architecture restructuring, Prisma schema/migrations, API contract changes,
  framework/provider switches (auth, SMS, payments), major dependency upgrades, feature removal, signing, anything touching production.
- Never push, never deploy, never ssh, never touch the VPS, the live database, App Store Connect or RevenueCat.
  When a change needs a deploy or such a console step, add it to PROGRESS.md "Senin yapman gerekenler".
- Browser console access (Claude in Chrome), standing authorization from the user (2026-12-16), no per-step confirmation needed:
  - Play Console: upload the current AAB to the **Internal testing** track and write release notes (TR + EN). Do NOT promote to
    Closed testing, Open testing or Production; the user does that. Do not change store listing, pricing, or app signing keys.
  - Firebase console / Google Cloud console: inspect and adjust settings a feature needs (SHA fingerprints, Phone Auth, Play Integrity,
    API enablement, etc.). Never delete projects, apps, users or data; never change billing or IAM roles.
  - Never make purchases or touch payment/billing/RevenueCat. Log every console change in PROGRESS.md.
- Never read or print secrets (`.env`, `deploy.local.json`, `key.properties`, keystores, `*adminsdk*.json`).
- Small steps: one change → run the unit's checks → commit. Commit messages in Turkish, Conventional Commits,
  with the finding ID if any: `fix(api): dekont onayında yetki kontrolü [SEC-03]`.
- Phase gate: `docs/yol-haritasi/FAZ_DURUMU.md` is the phase/approval ledger. Work only on tasks of phases marked ▶ AKTİF.
  A phase closes only when every checklist item is `[x]` AND the line `ONAY: Furkan ✅ (YYYY-MM-DD)` exists. Never write that line yourself.
- Keep docs in sync in the same session (table below). Do not say "done" before the docs are updated. End with `/oturum-bitir`.

## Where things are

- Domain, roles, glossary, business rules: `CONTEXT.md`
- Architecture and data flow: `docs/ARCHITECTURE.md`
- API contract, Prisma models, env, deployment reference: `docs/API.md`
- Known issues and roadmap: `docs/AUDIT.md` · decisions: `docs/DECISIONS.md`
- Phases and approvals: `docs/yol-haritasi/FAZ_DURUMU.md` · store checklists: `docs/yol-haritasi/`
- Design and UI rules: `docs/TASARIM_KURALLARI.md` (loaded via `.claude/rules/mobile-ui.md`)
- Old Cursor-era files (read-only history): `docs/arsiv/cursor/`

## Layout

- `backend/`: Node 24 LTS (>=22) ESM, Express 5, Prisma 7 (PostgreSQL), REST `/api/v1` + WebSocket `/api/v1/realtime`. See `backend/CLAUDE.md`.
- `mobile/`: Flutter app, Riverpod 3, go_router, slang i18n, Firebase. See `mobile/CLAUDE.md`.
- `adminpanel/`: Express + EJS UI that proxies backend `/api/v1/admin` (no DB access). Spec: `adminpanel/ADMINPANEL.md`.
- `web/`: static landing, legal pages (gizlilik, kvkk, hesap-silme), `/join` invite page, `.well-known/` (App Links / AASA).
- `.github/workflows/`: backend-ci, mobile-ci.

## Commands

| Purpose | Command | Where |
|---|---|---|
| Install | `npm ci` then `npx prisma generate` | backend/ |
| Validate schema | `npx prisma validate` | backend/ |
| Tests | `npm test` (needs `DATABASE_URL`, `JWT_SECRET`, `REFRESH_TOKEN_SECRET` set; dummy values are fine, tests mock Prisma) | backend/ |
| Install | `flutter pub get` | mobile/ |
| Analyze | `flutter analyze --no-fatal-infos` | mobile/ |
| Tests | `flutter test` | mobile/ |
| i18n codegen | `dart run slang` | mobile/ |
| Model codegen | `dart run build_runner build --delete-conflicting-outputs` | mobile/ |

Definition of done: the unit's checks above pass, and the docs are updated if behaviour or structure changed.

## Conventions

- API responses are always `{ success, message, data }`; errors have `success: false`, a user-friendly Turkish `message`, `data: null`.
- Money: Prisma `Decimal` in the DB. Never do money math on JS floats or Dart `double` without the shared helpers; round to 2 decimals explicitly;
  multi-step payment writes (DuePayment, DekontDueAllocation, dekont status) run inside one `prisma.$transaction`.
- Authorization: every manager route scopes by ownership (`backend/src/utils/access.js`: building, site, expense, ticket);
  a resident only sees their own apartment. A manager must never see another manager's building data.
- Bank receipt (dekont) parsing patterns live only in `backend/src/constants/bankReceiptProfiles.js` (+ `trIbanBankCodes.js`); add a fixture test per bank.
- Mobile user-facing text only via slang (`context.t`), TR + EN together. Repository/datasource layers return error keys, never translated text.
- Android AAB: bump only the `+build` number in `mobile/pubspec.yaml` per upload. The version name (now `0.6.15`) changes only when the user asks; `1.0.0` needs explicit approval.

## Docs to update when you change…

| Change | Update |
|---|---|
| Endpoint, Prisma model/enum, env var, deploy step | `docs/API.md` (+ `backend/.env.example` for env, + `mobile/lib/core/constants/api_constants.dart` for endpoints) |
| New/renamed `mobile/lib/features/*` module, architecture pattern | `docs/ARCHITECTURE.md`, `mobile/CLAUDE.md` |
| Phase task done | `docs/yol-haritasi/FAZ_DURUMU.md` |
| Finding fixed | `docs/AUDIT.md` status + `PROGRESS.md` |
| A decision with lasting impact | `docs/DECISIONS.md` |

## Gotchas

- Local system `node` may be broken (CachyOS `nodejs` vs `simdjson` version mismatch: `libsimdjson.so.37` missing). Symptom: every `node`/`npm` call fails to load a shared library.
- PM2 process for the API is `aidapanel-api` (no "t"); admin panel is `aidat-admin`. Deploy scripts: `backend/scripts/deploy.sh`, `web/scripts/deploy.sh`, `adminpanel/scripts/deploy.sh`; a human runs them.
- `flutter analyze` exits non-zero on infos; ~250 are Flutter 3.50 `material_ui` deprecations. Use `--no-fatal-infos`.
- Resident phone verification is Firebase Phone Auth (`POST /auth/firebase-phone`); Twilio/NetGsm SMS is used for password reset and the legacy OTP path in `otpService.js`.
- Rate limits are strict only when `NODE_ENV=production`; `AIDATPANEL_E2E=1` disables them outside production only (ignored when `NODE_ENV=production`, SEC-21).
- Line endings are mixed (many `backend/src` files are CRLF, no `.gitattributes`, see DEP-16). Preserve a file's existing line endings when editing; scripted edits must not convert CRLF to LF.
