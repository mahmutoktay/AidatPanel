import { jest } from "@jest/globals";
import fs from "node:fs";
import path from "node:path";

const deleteFirebaseUser = jest.fn();
const publishForceLogout = jest.fn();
jest.unstable_mockModule("../src/services/sessionService.js", () => ({ publishForceLogout }));
let firebaseReady = true;
jest.unstable_mockModule("../src/config/firebase.js", () => ({
  isFirebaseReady: () => firebaseReady,
  getAuth: () => ({ deleteUser: deleteFirebaseUser }),
}));
jest.unstable_mockModule("../src/config/logger.js", () => ({
  logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
}));

const { anonymizeUserInTx, finalizeAnonymization } = await import(
  "../src/services/me/accountAnonymizationService.js"
);

function makeTx(tickets = []) {
  const m = () => ({ updateMany: jest.fn(), deleteMany: jest.fn(), update: jest.fn(), findMany: jest.fn() });
  const tx = {
    ticket: m(),
    dekont: m(),
    due: m(),
    notification: m(),
    passwordResetToken: m(),
    userSession: m(),
    user: m(),
  };
  tx.ticket.findMany.mockResolvedValue(tickets);
  tx.userSession.findMany = jest.fn().mockResolvedValue([{ id: "s1" }, { id: "s2" }]);
  return tx;
}

const user = {
  id: "u1",
  name: "Ayşe Demir",
  apartmentId: "a1",
  profilePicture: "av.jpg",
  firebaseUid: "fb-1",
};

beforeEach(() => {
  firebaseReady = true;
  deleteFirebaseUser.mockReset();
});

describe("anonymizeUserInTx [SEC-07]", () => {
  test("kullanıcı kişisel alanları temizlenir; firebaseUid ve avatar da gider", async () => {
    const tx = makeTx([{ id: "t1", attachmentPath: "t1.jpg" }]);
    const out = await anonymizeUserInTx(tx, user);

    const data = tx.user.update.mock.calls[0][0].data;
    expect(data).toMatchObject({
      email: "deleted.u1@closed.aidatpanel.invalid",
      phone: null,
      name: "Silinmiş kullanıcı",
      apartmentId: null,
      fcmToken: null,
      profilePicture: null,
      firebaseUid: null,
    });
    expect(data.deletedAt).toBeInstanceOf(Date);
    expect(data.passwordHash).toBeTruthy();
    expect(out).toEqual({
      avatar: "av.jpg",
      ticketAttachments: ["t1.jpg"],
      firebaseUid: "fb-1",
      userId: "u1",
      sessionIds: ["s1", "s2"],
    });
  });

  test("oturum, bildirim, sıfırlama jetonu silinir; dekont ham metni, talep eki ve ad kopyası temizlenir", async () => {
    const tx = makeTx([{ id: "t1", attachmentPath: "t1.jpg" }]);
    await anonymizeUserInTx(tx, user);

    expect(tx.userSession.deleteMany).toHaveBeenCalledWith({ where: { userId: "u1" } });
    expect(tx.notification.deleteMany).toHaveBeenCalledWith({ where: { userId: "u1" } });
    expect(tx.passwordResetToken.deleteMany).toHaveBeenCalledWith({ where: { userId: "u1" } });
    expect(tx.dekont.updateMany).toHaveBeenCalledWith({
      where: { uploadedById: "u1" },
      data: { rawText: null, parsedJson: null, verificationJson: null, senderIban: null },
    });
    expect(tx.ticket.updateMany).toHaveBeenCalledWith({
      where: { userId: "u1", attachmentPath: { not: null } },
      data: { attachmentPath: null },
    });
    expect(tx.due.updateMany).toHaveBeenCalledWith({
      where: { apartmentId: "a1", residentNameSnapshot: "Ayşe Demir" },
      data: { residentNameSnapshot: null },
    });
  });

  test("dairesi olmayan kullanıcıda due güncellenmez, ekli talep yoksa ticket güncellenmez", async () => {
    const tx = makeTx([]);
    await anonymizeUserInTx(tx, { ...user, apartmentId: null });
    expect(tx.due.updateMany).not.toHaveBeenCalled();
    expect(tx.ticket.updateMany).not.toHaveBeenCalled();
  });
});

describe("finalizeAnonymization [SEC-07]", () => {
  test("açık oturumlara force_logout yayınlanır", async () => {
    publishForceLogout.mockReset();
    await finalizeAnonymization({
      avatar: null,
      ticketAttachments: [],
      firebaseUid: null,
      userId: "u1",
      sessionIds: ["s1", "s2"],
    });
    expect(publishForceLogout).toHaveBeenCalledWith("u1", "s1");
    expect(publishForceLogout).toHaveBeenCalledWith("u1", "s2");
  });

  test("avatar ve talep eki dosyalarını siler, Firebase kullanıcısını siler", async () => {
    fs.mkdirSync("uploads/avatars", { recursive: true });
    fs.mkdirSync("uploads/tickets", { recursive: true });
    const av = path.join("uploads/avatars", `__t-${Date.now()}.jpg`);
    const at = path.join("uploads/tickets", `__t-${Date.now()}.jpg`);
    fs.writeFileSync(av, "x");
    fs.writeFileSync(at, "x");

    await finalizeAnonymization({
      avatar: path.basename(av),
      ticketAttachments: [path.basename(at), "yok.jpg"],
      firebaseUid: "fb-1",
    });

    expect(fs.existsSync(av)).toBe(false);
    expect(fs.existsSync(at)).toBe(false);
    expect(deleteFirebaseUser).toHaveBeenCalledWith("fb-1");
  });

  test("Firebase hatası hesap silmeyi bozmaz; Firebase hazır değilse çağrılmaz", async () => {
    deleteFirebaseUser.mockRejectedValue(new Error("network"));
    await expect(
      finalizeAnonymization({ avatar: null, ticketAttachments: [], firebaseUid: "fb-1" })
    ).resolves.toBeUndefined();

    firebaseReady = false;
    deleteFirebaseUser.mockClear();
    await finalizeAnonymization({ avatar: null, ticketAttachments: [], firebaseUid: "fb-1" });
    expect(deleteFirebaseUser).not.toHaveBeenCalled();
  });

  test("yol gezinmesi: avatar adı klasör dışına çıkamaz", async () => {
    const outside = path.resolve("uploads/__keep.txt");
    fs.mkdirSync("uploads", { recursive: true });
    fs.writeFileSync(outside, "x");
    await finalizeAnonymization({ avatar: "../__keep.txt", ticketAttachments: [], firebaseUid: null });
    expect(fs.existsSync(outside)).toBe(true);
    fs.unlinkSync(outside);
  });
});
