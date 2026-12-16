import { jest } from "@jest/globals";

const db = {
  user: { findFirst: jest.fn() },
  apartment: { findUnique: jest.fn() },
  due: { findMany: jest.fn() },
  dekont: { findFirst: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
jest.unstable_mockModule("../src/utils/dekontUploadFile.js", () => ({
  validateMulterDekontFile: jest.fn(async () => ({ ok: true, fileHash: "h1", sizeBytes: 10 })),
  cleanupMulterTempFile: jest.fn(async () => {}),
}));
jest.unstable_mockModule("../src/services/dekontStorageService.js", () => ({
  saveDekontFile: jest.fn(),
  moveTempToDekontFile: jest.fn(),
  dekontFileExists: jest.fn(async () => true),
  deleteDekontFile: jest.fn(),
  resolveDekontAbsolutePath: jest.fn(),
  createDekontReadStream: jest.fn(),
  readDekontFileBuffer: jest.fn(),
  safeDekontFilename: jest.fn(),
}));

const { createDekontFromUpload, assertCanAccessDekont, reviewDekont } = await import(
  "../src/services/dekontService.js"
);
const upload = await import("../src/utils/dekontUploadFile.js");
const storage = await import("../src/services/dekontStorageService.js");

const resident = { id: "r1", role: "RESIDENT" };
const file = { buffer: Buffer.from("%PDF-1.4"), size: 8, originalname: "d.pdf" };

beforeEach(() => {
  jest.clearAllMocks();
  upload.validateMulterDekontFile.mockResolvedValue({ ok: true, fileHash: "h1", sizeBytes: 10 });
  storage.dekontFileExists.mockResolvedValue(true);
  db.user.findFirst.mockResolvedValue({ apartmentId: "apt-mine" });
  db.apartment.findUnique.mockResolvedValue({ id: "apt-mine", buildingId: "b1", building: {} });
});

const duplicateIn = (apartmentId) => ({
  id: "dk-old",
  apartmentId,
  buildingId: "b1",
  status: "NEEDS_MANAGER_REVIEW",
  storedPath: "b1/dk-old.pdf",
  createdAt: new Date(),
});

test("duplicate of another apartment's receipt reveals nothing [SEC-23]", async () => {
  db.dekont.findFirst.mockResolvedValue(duplicateIn("apt-other"));
  const err = await createDekontFromUpload(resident, file).catch((e) => e);
  expect(err.statusCode).toBe(409);
  expect(err.data ?? null).toBeNull();
});

test("a broken record of another apartment is not deleted on re-upload [SEC-23]", async () => {
  db.dekont.findFirst.mockResolvedValue(duplicateIn("apt-other"));
  db.dekont.delete = async () => {
    throw new Error("must not delete");
  };
  storage.dekontFileExists.mockResolvedValue(false);
  const err = await createDekontFromUpload(resident, file).catch((e) => e);
  expect(err.statusCode).toBe(409);
  expect(err.data ?? null).toBeNull();
  delete db.dekont.delete;
});

test("duplicate of the resident's own receipt still returns it", async () => {
  db.dekont.findFirst.mockResolvedValue(duplicateIn("apt-mine"));
  const err = await createDekontFromUpload(resident, file).catch((e) => e);
  expect(err.statusCode).toBe(409);
  expect(err.data.dekontId).toBe("dk-old");
});

describe("dekont access and review scope [TST-03]", () => {
  const row = {
    id: "dk-1",
    uploadedById: "r1",
    status: "NEEDS_MANAGER_REVIEW",
    building: { managerId: "m1" },
  };
  beforeEach(() => {
    db.dekont.findUnique = async ({ where }) => (where.id === "dk-1" ? row : null);
  });

  test("uploader and building manager can access; others get 404", async () => {
    await expect(assertCanAccessDekont("dk-1", { id: "r1", role: "RESIDENT" })).resolves.toBeTruthy();
    await expect(assertCanAccessDekont("dk-1", { id: "m1", role: "MANAGER" })).resolves.toBeTruthy();
    for (const user of [
      { id: "r2", role: "RESIDENT" },
      { id: "m2", role: "MANAGER" },
      { id: "m1", role: "RESIDENT" },
    ]) {
      await expect(assertCanAccessDekont("dk-1", user)).rejects.toMatchObject({ statusCode: 404 });
    }
  });

  test("another manager cannot review the dekont", async () => {
    await expect(
      reviewDekont("dk-1", "m2", { decision: "REJECT", note: "x" })
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});
