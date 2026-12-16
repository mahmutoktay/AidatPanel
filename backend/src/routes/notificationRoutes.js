import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isE2E } from "../config/e2e.js";
import { validate } from "../middlewares/validate.js";
import { notificationSchemas } from "../validators/notificationValidator.js";
import {
  listNotifications,
  getUnreadCount,
  markNotificationRead,
  markAllNotificationsRead,
  createDevSeedNotification,
} from "../controllers/notificationController.js";

const router = Router();

router.use(authMiddleware);

/** Development / E2E test bildirimi oluştur */
const devSeedEnabled =
  process.env.NODE_ENV === "development" || isE2E();

if (devSeedEnabled) {
  router.post("/dev/seed", createDevSeedNotification);
  /** test.py geriye dönük uyumluluk */
  router.post("/_e2e/seed", createDevSeedNotification);
}

router.get("/unread-count", getUnreadCount);
router.get("/", validate(notificationSchemas.list), listNotifications);
router.patch("/read-all", markAllNotificationsRead);
router.patch(
  "/:id/read",
  validate(notificationSchemas.markRead),
  markNotificationRead
);

export default router;
