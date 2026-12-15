import { jest } from "@jest/globals";
import path from "node:path";

const db = {
  user: { findFirst: jest.fn(), findUnique: jest.fn() },
  ticket: { findUnique: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
jest.unstable_mockModule("../src/services/meService.js", () => ({
  userPublicSelect: {},
  toPublicUser: (u) => u,
}));

const { getAvatarFileForViewerService } = await import("../src/services/me/profilePictureService.js");
const { getTicketAttachmentPathService } = await import("../src/services/ticketService.js");

const owner = (managerId = "mgr1") => ({
  id: "res1",
  apartment: { building: { managerId } },
});

describe("avatar erişimi [SEC-06]", () => {
  test("sahibi kendi fotoğrafını görür", async () => {
    db.user.findFirst.mockResolvedValue(owner());
    const r = await getAvatarFileForViewerService("res1", "a.png");
    expect(r.mimeType).toBe("image/png");
    expect(r.absolutePath).toBe(path.resolve("uploads/avatars", "a.png"));
  });

  test("sakinin bina yöneticisi görür", async () => {
    db.user.findFirst.mockResolvedValue(owner("mgr1"));
    expect(await getAvatarFileForViewerService("mgr1", "a.jpg")).not.toBeNull();
  });

  test("sakin kendi bina yöneticisinin fotoğrafını görür", async () => {
    db.user.findFirst.mockResolvedValue({ id: "mgr1", apartment: null });
    db.user.findUnique.mockResolvedValue({ apartment: { building: { managerId: "mgr1" } } });
    expect(await getAvatarFileForViewerService("res2", "m.jpg")).not.toBeNull();
  });

  test("başka bina yöneticisi / başka sakin göremez (null → 404)", async () => {
    db.user.findFirst.mockResolvedValue(owner("mgr1"));
    db.user.findUnique.mockResolvedValue({ apartment: { building: { managerId: "mgr9" } } });
    expect(await getAvatarFileForViewerService("mgr2", "a.jpg")).toBeNull();
    expect(await getAvatarFileForViewerService("res2", "a.jpg")).toBeNull();
  });

  test("kayıt yoksa ve yol gezinmesinde null/güvenli yol", async () => {
    db.user.findFirst.mockResolvedValue(null);
    expect(await getAvatarFileForViewerService("x", "yok.jpg")).toBeNull();
    db.user.findFirst.mockResolvedValue(owner());
    const r = await getAvatarFileForViewerService("res1", "../../etc/passwd.png");
    expect(r.absolutePath).toBe(path.resolve("uploads/avatars", "passwd.png"));
    expect(db.user.findFirst.mock.calls.at(-1)[0].where.profilePicture).toBe("passwd.png");
  });
});

describe("talep eki erişimi [SEC-06]", () => {
  const ticket = (over = {}) => ({
    id: "t1",
    userId: "res1",
    attachmentPath: "ticket-t1-1.jpg",
    apartment: { buildingId: "b1", building: { managerId: "mgr1" } },
    ...over,
  });

  test("talep sahibi ve bina yöneticisi erişir", async () => {
    db.ticket.findUnique.mockResolvedValue(ticket());
    const expected = path.resolve("uploads/tickets", "ticket-t1-1.jpg");
    expect(await getTicketAttachmentPathService("t1", { id: "res1", role: "RESIDENT" })).toBe(expected);
    expect(await getTicketAttachmentPathService("t1", { id: "mgr1", role: "MANAGER" })).toBe(expected);
  });

  test("başka sakin veya başka yönetici 404 alır", async () => {
    db.ticket.findUnique.mockResolvedValue(ticket());
    await expect(getTicketAttachmentPathService("t1", { id: "res2", role: "RESIDENT" })).rejects.toMatchObject({ statusCode: 404 });
    await expect(getTicketAttachmentPathService("t1", { id: "mgr2", role: "MANAGER" })).rejects.toMatchObject({ statusCode: 404 });
  });

  test("ek yoksa 404", async () => {
    db.ticket.findUnique.mockResolvedValue(ticket({ attachmentPath: null }));
    await expect(getTicketAttachmentPathService("t1", { id: "res1", role: "RESIDENT" })).rejects.toMatchObject({ statusCode: 404 });
  });
});
