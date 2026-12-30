import { config } from "dotenv";
config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import customersRoutes from "./routes/customersRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import backupsRoutes from "./routes/backupsRoutes.js";
import auditRoutes from "./routes/auditRoutes.js";
import notificationsRoutes from "./routes/notificationsRoutes.js";
import explorerRoutes from "./routes/explorerRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import subscriptionsRoutes from "./routes/subscriptionsRoutes.js";
import opsRoutes from "./routes/opsRoutes.js";
import systemRoutes from "./routes/systemRoutes.js";
import { requireAdminSession } from "./middleware/requireAdminSession.js";
import { csrfProtection } from "./middleware/csrf.js";
import { flashMiddleware } from "./middleware/flash.js";
import * as labels from "./utils/enumLabels.js";
import * as fmt from "./utils/format.js";
import { safeJson } from "./utils/safeJson.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.ADMIN_PORT || 4300;

// nginx'in ilettiği gerçek istemci IP'si; yalnız aynı makineden gelen X-Forwarded-For'a güvenilir. [SEC-12]
app.set("trust proxy", "loopback");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        // Alpine.js ifadeleri dahili olarak Function() kullanır; unsafe-eval zorunlu
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        fontSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'", process.env.ADMIN_API_BASE || "http://127.0.0.1:4200"],
      },
    },
  })
);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(csrfProtection);
app.use(flashMiddleware);
app.locals.labels = labels;
app.locals.fmt = fmt;
app.locals.safeJson = safeJson;
app.use("/fonts", express.static(path.join(__dirname, "../public/fonts"), { maxAge: "30d", immutable: true }));
app.use("/css", express.static(path.join(__dirname, "../public/css")));
app.use("/js", express.static(path.join(__dirname, "../public/js")));

app.use("/auth", authRoutes);

const authed = requireAdminSession;

// Buradan sonraki her yol oturum ister; /auth/me tek kez çağrılır.
app.use(authed);
app.use("/", dashboardRoutes);
app.use("/", customersRoutes);
app.use("/", analyticsRoutes);
app.use("/", systemRoutes);
app.use("/explorer", explorerRoutes);
app.use("/search", searchRoutes);
app.use("/subscriptions", subscriptionsRoutes);
app.use("/ops", opsRoutes);
app.use("/audit", auditRoutes);
app.use("/backups", backupsRoutes);
app.use("/notifications", notificationsRoutes);

// Eski adresler
const keepQuery = (to) => (req, res) => {
  const qs = new URLSearchParams(req.query).toString();
  res.redirect(301, to + (qs ? `?${qs}` : ""));
};
app.get("/growth", keepQuery("/subscriptions"));
app.get("/reports/dekonts", keepQuery("/ops/dekonts"));
app.get("/reports/residents", keepQuery("/search"));

app.use((req, res) => res.status(404).render("pages/not-found", { title: "Sayfa bulunamadı" }));

// Üretimde panele yalnız nginx üzerinden ulaşılır.
const host = process.env.ADMIN_HOST || (process.env.NODE_ENV === "production" ? "127.0.0.1" : undefined);
app.listen({ port, host }, (err) => {
  if (err) throw err;
  console.log(`Admin panel http://localhost:${port}`);
});
