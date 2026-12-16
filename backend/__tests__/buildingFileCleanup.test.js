import { jest } from "@jest/globals";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "aidat-files-"));
jest.unstable_mockModule("../src/config/dekont.js", () => ({ DEKONT_UPLOAD_DIR: root }));
jest.unstable_mockModule("../src/config/logger.js", () => ({
  logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
}));

const { collectBuildingFiles, removeBuildingFiles } = await import(
  "../src/services/buildingFileCleanupService.js"
);

function touch(rel) {
  const abs = path.join(root, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, "x");
  return abs;
}

afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe("bina dosya temizliği [ARC-22]", () => {
  test("collectBuildingFiles dekont, gider makbuzu ve talep ekini tekilleştirerek toplar", async () => {
    const db = {
      dekont: { findMany: jest.fn().mockResolvedValue([{ storedPath: "Binalar/b1/Sakinler/d1.pdf" }]) },
      expense: {
        findMany: jest.fn().mockResolvedValue([
          { storedPaths: ["Binalar/b1/Giderler/e1.jpg", "Binalar/b1/Sakinler/d1.pdf"] },
          { storedPaths: null },
        ]),
      },
      ticket: { findMany: jest.fn().mockResolvedValue([{ attachmentPath: "t1.jpg" }]) },
    };
    const out = await collectBuildingFiles(db, "b1");
    expect(out.storedPaths.sort()).toEqual(["Binalar/b1/Giderler/e1.jpg", "Binalar/b1/Sakinler/d1.pdf"]);
    expect(out.ticketAttachments).toEqual(["t1.jpg"]);
  });

  test("removeBuildingFiles dosyaları ve bina klasörünü siler, olmayan dosyada hata vermez", async () => {
    const a = touch("Binalar/b2/Sakinler/d1.pdf");
    const b = touch("Binalar/b2/Giderler/e1.jpg");
    const stray = touch("Binalar/b2/Yoneticiler/other.pdf"); // DB'de kaydı olmayan artık
    const attDir = path.resolve("uploads/tickets");
    fs.mkdirSync(attDir, { recursive: true });
    const att = path.join(attDir, `__test-${Date.now()}.jpg`);
    fs.writeFileSync(att, "x");

    const res = await removeBuildingFiles("b2", {
      storedPaths: ["Binalar/b2/Sakinler/d1.pdf", "Binalar/b2/Giderler/e1.jpg", "Binalar/b2/yok.pdf"],
      ticketAttachments: [path.basename(att), "yok.jpg"],
    });

    expect(res.failed).toBe(0);
    expect(fs.existsSync(a)).toBe(false);
    expect(fs.existsSync(b)).toBe(false);
    expect(fs.existsSync(stray)).toBe(false);
    expect(fs.existsSync(path.join(root, "Binalar/b2"))).toBe(false);
    expect(fs.existsSync(att)).toBe(false);
  });

  test("buildingId ile klasör dışına çıkılamaz", async () => {
    const outside = touch("keep/me.txt");
    await removeBuildingFiles("../keep", { storedPaths: [], ticketAttachments: [] });
    expect(fs.existsSync(outside)).toBe(true);
  });
});
