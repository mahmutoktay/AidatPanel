# backend/ — AidatPanel API

Node 24 LTS (CI; engines >=22) ESM (`"type": "module"`), Express 5, Prisma 7 (adapter-pg / adapter-neon), PostgreSQL, zod, pino, jest + supertest.

## Commands (run in backend/)

| Purpose | Command |
|---|---|
| Install | `npm ci && npx prisma generate` |
| Validate schema | `npx prisma validate` |
| Tests | `DATABASE_URL=postgresql://x:x@127.0.0.1:1/none JWT_SECRET=local-test-jwt-secret-minimum-32-chars REFRESH_TOKEN_SECRET=local-test-refresh-secret-minimum-32chars NODE_ENV=test npm test` |
| Dev server (needs a real DB in `.env`) | `npm run dev` |

npm 12 does not run dependency install scripts by default; after `npm ci` always run `npx prisma generate`.

## Structure

`index.js` → `src/routes` → `src/controllers` (wrapped in `asyncHandler`) → `src/services` → Prisma.
Validation: zod schemas in `src/validators/`, applied by the `validate()` middleware in each route.
Auth: `authMiddleware` (JWT + `UserSession` check) + `requireRoles` (`roleMiddleware.js`). Ownership checks: `src/utils/access.js`.
Jobs (`src/jobs/`) and the dekont pipeline queue run in-process; run a single API process.

## Rules

- Every new route: auth middleware, role check, zod schema, ownership check through `utils/access.js` (or an equivalent `where` with `managerId`).
- Errors: throw `HttpError` (`src/utils/httpError.js`); the central error handler builds `{ success: false, message, data: null }`. No `process.exit` in request paths.
- Logging: `src/config/logger.js` (pino). Never log tokens, OTP codes, passwords, full phone numbers, IBANs or OCR raw text.
- Money: Prisma `Decimal`. All money maths goes through `src/utils/money.js` (`toCents`, `sumMoney`, `roundMoney`, `splitMoney`: integer-kuruş, remainder-preserving); due totals live in `src/utils/duePaymentTotals.js`. Compare amounts in kuruş, not floats.
  Payment application (`dekontPaymentService.js`) and multi-row writes go in one `prisma.$transaction`, with the status guard inside the transaction.
- Rate limiting: `src/middlewares/rateLimitMiddleware.js` (api, auth, otp, strict, dekont upload) and `adminRateLimitMiddleware.js`. Any new SMS/OTP/reset endpoint gets `otpLimiter` or `strictLimiter`.
- Uploads: dekont/expense files go through `fileValidationService.js` (magic bytes) and are served only via authenticated endpoints; avatars (`/me/avatars/:filename`) and ticket attachments (`/tickets/:id/attachment`) too (no `express.static`, SEC-06).
- Dekont parsing regex lives only in `src/constants/bankReceiptProfiles.js`; tests in `__tests__/bankReceiptProfiles.test.js`.
- New env var → `.env.example` and `docs/API.md` in the same commit.
- Schema change → new migration in `prisma/migrations/` (never edit an applied one). Ask the user first; applying it on the server is a human step (`npx prisma migrate deploy`).
- Tests mock Prisma with `jest.unstable_mockModule`; when a module gains a new export, update the mocks that replace it.
