import { jest } from "@jest/globals";
import fs from "fs/promises";
import os from "os";
import path from "path";
import sharp from "sharp";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: {
    user: { findUnique: jest.fn(), update: jest.fn() },
    ticket: { findUnique: jest.fn(), update: jest.fn() },
  },
}));

const { prisma } = await import("../src/config/db.js");
const { uploadProfilePictureService } = await import(
  "../src/services/me/profilePictureService.js"
);
const { uploadTicketAttachmentService } = await import(
  "../src/services/ticketService.js"
);

let cwdBefore;
let tmp;

beforeEach(async () => {
  cwdBefore = process.cwd();
  tmp = await fs.mkdtemp(path.join(os.tmpdir(), "img-"));
  process.chdir(tmp);
  jest.clearAllMocks();
});

afterEach(async () => {
  process.chdir(cwdBefore);
  await fs.rm(tmp, { recursive: true, force: true });
});

const fakeImage = (mimetype) => ({
  mimetype,
  size: 16,
  buffer: Buffer.from("<script>alert(1)</script>"),
});

test("avatar: GIF olarak etiketli görüntü olmayan içerik 400 ile reddedilir [SEC-19]", async () => {
  prisma.user.findUnique.mockResolvedValue({ id: "u1", profilePicture: null });
  await expect(
    uploadProfilePictureService("u1", fakeImage("image/gif"))
  ).rejects.toMatchObject({ statusCode: 400 });
  expect(prisma.user.update).not.toHaveBeenCalled();
  expect(await fs.readdir("uploads/avatars")).toEqual([]);
});

test("avatar: geçerli GIF yeniden kodlanır, eski avatar silinir [SEC-19]", async () => {
  const gif = await sharp({
    create: { width: 8, height: 8, channels: 3, background: "#fff" },
  })
    .gif()
    .toBuffer();
  await fs.mkdir("uploads/avatars", { recursive: true });
  await fs.writeFile("uploads/avatars/old.jpg", "x");
  prisma.user.findUnique.mockResolvedValue({ id: "u1", profilePicture: "old.jpg" });
  prisma.user.update.mockImplementation(async ({ data }) => ({
    id: "u1",
    ...data,
  }));
  await uploadProfilePictureService("u1", {
    mimetype: "image/gif",
    size: gif.length,
    buffer: gif,
  });
  const files = await fs.readdir("uploads/avatars");
  expect(files).toHaveLength(1);
  expect(files[0]).toMatch(/^avatar-u1-\d+\.gif$/);
});

test("avatar: bozuk görsel yüklenirse mevcut avatar korunur [SEC-19]", async () => {
  await fs.mkdir("uploads/avatars", { recursive: true });
  await fs.writeFile("uploads/avatars/old.jpg", "x");
  prisma.user.findUnique.mockResolvedValue({ id: "u1", profilePicture: "old.jpg" });
  await expect(
    uploadProfilePictureService("u1", fakeImage("image/png"))
  ).rejects.toMatchObject({ statusCode: 400 });
  expect(await fs.readdir("uploads/avatars")).toEqual(["old.jpg"]);
});

test("talep eki: görüntü olmayan içerik 400 ile reddedilir, eski ek korunur [SEC-19]", async () => {
  await fs.mkdir("uploads/tickets", { recursive: true });
  await fs.writeFile("uploads/tickets/old.jpg", "x");
  prisma.ticket.findUnique.mockResolvedValue({
    id: "t1",
    userId: "u1",
    status: "OPEN",
    attachmentPath: "old.jpg",
  });
  await expect(
    uploadTicketAttachmentService("t1", "u1", fakeImage("image/jpeg"))
  ).rejects.toMatchObject({ statusCode: 400 });
  expect(prisma.ticket.update).not.toHaveBeenCalled();
  expect(await fs.readdir("uploads/tickets")).toEqual(["old.jpg"]);
});
