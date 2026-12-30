import express from "express";
import { api } from "../services/apiClient.js";

const router = express.Router();

router.post("/:id/read", async (req, res) => {
  await api(req, `/notifications/${req.params.id}/read`, { method: "PATCH" });
  const back = req.get("referer") || "/";
  res.redirect(back);
});

router.post("/read-all", async (req, res) => {
  const { json } = await api(req, "/notifications", { query: { unreadOnly: "true" } });
  const unread = json?.data || [];
  await Promise.all(
    unread.map((n) => api(req, `/notifications/${n.id}/read`, { method: "PATCH" }))
  );
  const back = req.get("referer") || "/";
  res.redirect(back);
});

export default router;
