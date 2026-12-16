import { jest } from "@jest/globals";
import fs from "fs/promises";
import os from "os";
import path from "path";

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: { dbBackup: { findMany: jest.fn(), update: jest.fn() } },
}));
jest.unstable_mockModule("../src/services/admin/adminAuditService.js", () => ({
  writeAdminAuditLog: jest.fn(),
}));

const { prisma } = await import("../src/config/db.js");
const { buildPgDumpEnv, pruneExpiredBackups } = await import(
  "../src/services/admin/adminBackupService.js"
);

describe("buildPgDumpEnv [SEC-18]", () => {
  test("parola ve bağlantı bilgisi PG* env değişkenlerine bölünür", () => {
    expect(
      buildPgDumpEnv("postgresql://app%40u:p%2Fw%3A1@db.example.com:6543/aidat?sslmode=require&schema=public")
    ).toEqual({
      PGHOST: "db.example.com",
      PGPORT: "6543",
      PGUSER: "app@u",
      PGPASSWORD: "p/w:1",
      PGDATABASE: "aidat",
      PGSSLMODE: "require",
    });
  });

  test("parolasız yerel URL", () => {
    expect(buildPgDumpEnv("postgresql://localhost/aidat")).toEqual({
      PGHOST: "localhost",
      PGDATABASE: "aidat",
    });
  });
});

describe("pruneExpiredBackups [SEC-18]", () => {
  let dir;
  const env = { ...process.env };

  beforeEach(async () => {
    jest.clearAllMocks();
    dir = await fs.mkdtemp(path.join(os.tmpdir(), "bk-"));
    process.env.ADMIN_BACKUP_DIR = dir;
  });
  afterEach(async () => {
    process.env = { ...env };
    await fs.rm(dir, { recursive: true, force: true });
  });

  test("varsayılan (kapalı) hiçbir şey silmez", async () => {
    delete process.env.ADMIN_BACKUP_RETENTION_DAYS;
    expect(await pruneExpiredBackups()).toBe(0);
    expect(prisma.dbBackup.findMany).not.toHaveBeenCalled();
  });

  test("süresi dolan yedeğin dosyası silinir, kayıt EXPIRED olur", async () => {
    process.env.ADMIN_BACKUP_RETENTION_DAYS = "30";
    await fs.writeFile(path.join(dir, "old.sql.gz"), "x");
    prisma.dbBackup.findMany.mockResolvedValue([{ id: "b1", filename: "old.sql.gz" }]);
    const now = new Date("2026-12-16T00:00:00Z");

    expect(await pruneExpiredBackups(now)).toBe(1);

    expect(prisma.dbBackup.findMany.mock.calls[0][0].where.completedAt.lt).toEqual(
      new Date("2026-11-16T00:00:00Z")
    );
    expect(await fs.readdir(dir)).toEqual([]);
    expect(prisma.dbBackup.update).toHaveBeenCalledWith({
      where: { id: "b1" },
      data: { status: "EXPIRED", downloadTokenHash: null, downloadTokenExpiresAt: null },
    });
  });
});
