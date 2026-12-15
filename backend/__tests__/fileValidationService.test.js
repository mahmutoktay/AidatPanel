import fs from "fs/promises";
import os from "os";
import path from "path";
import sharp from "sharp";
import {
  validateDekontUploadFile,
  validateDekontUploadFileFromPath,
} from "../src/services/fileValidationService.js";
import { DEKONT_MAX_BYTES } from "../src/config/dekont.js";

const PDF = Buffer.from("%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");
let png;
let tmp;

beforeAll(async () => {
  png = await sharp({
    create: { width: 4, height: 4, channels: 3, background: "#000" },
  })
    .png()
    .toBuffer();
  tmp = await fs.mkdtemp(path.join(os.tmpdir(), "fv-"));
});

afterAll(async () => {
  await fs.rm(tmp, { recursive: true, force: true });
});

const onDisk = async (name, buf) => {
  const p = path.join(tmp, name);
  await fs.writeFile(p, buf);
  return p;
};

describe("validateDekontUploadFile (buffer)", () => {
  test("geçerli PDF ve PNG kabul edilir, hash döner", async () => {
    const pdf = await validateDekontUploadFile(PDF, {
      mimetype: "application/pdf",
      size: PDF.length,
    });
    expect(pdf).toMatchObject({ ok: true, mime: "application/pdf" });
    expect(pdf.fileHash).toMatch(/^[0-9a-f]{64}$/);

    const img = await validateDekontUploadFile(png, {
      mimetype: "image/png",
      size: png.length,
    });
    expect(img).toMatchObject({ ok: true, mime: "image/png" });
  });

  test("boş dosya, bilinmeyen tür ve bildirilen türle uyuşmazlık reddedilir", async () => {
    expect(await validateDekontUploadFile(Buffer.alloc(0), {})).toMatchObject({
      ok: false,
      code: 400,
    });
    expect(
      await validateDekontUploadFile(Buffer.from("<html></html>"), {
        mimetype: "application/pdf",
        size: 13,
      })
    ).toMatchObject({ ok: false, code: 400 });
    expect(
      await validateDekontUploadFile(png, { mimetype: "application/pdf", size: png.length })
    ).toMatchObject({ ok: false, code: 400 });
  });

  test("boyut sınırı aşılırsa 413", async () => {
    expect(
      await validateDekontUploadFile(PDF, { mimetype: "application/pdf", size: DEKONT_MAX_BYTES + 1 })
    ).toMatchObject({ ok: false, code: 413 });
  });
});

describe("validateDekontUploadFileFromPath (disk)", () => {
  test("geçerli PDF/PNG kabul edilir", async () => {
    const pdfPath = await onDisk("a.pdf", PDF);
    expect(
      await validateDekontUploadFileFromPath(pdfPath, { mimetype: "application/pdf" })
    ).toMatchObject({ ok: true, mime: "application/pdf", sizeBytes: PDF.length });
    const pngPath = await onDisk("a.png", png);
    expect(
      await validateDekontUploadFileFromPath(pngPath, { mimetype: "application/octet-stream" })
    ).toMatchObject({ ok: true, mime: "image/png" });
  });

  test("olmayan dosya, bilinmeyen tür ve uyuşmayan MIME reddedilir", async () => {
    expect(
      await validateDekontUploadFileFromPath(path.join(tmp, "yok.pdf"), {})
    ).toMatchObject({ ok: false, code: 400 });
    const txt = await onDisk("a.txt", Buffer.from("merhaba dunya"));
    expect(
      await validateDekontUploadFileFromPath(txt, { mimetype: "application/pdf" })
    ).toMatchObject({ ok: false, code: 400 });
    const pngPath = await onDisk("b.png", png);
    expect(
      await validateDekontUploadFileFromPath(pngPath, { mimetype: "application/pdf" })
    ).toMatchObject({ ok: false, code: 400 });
  });

  test("boyut sınırı aşılırsa 413", async () => {
    const p = await onDisk("c.pdf", PDF);
    expect(
      await validateDekontUploadFileFromPath(p, { size: DEKONT_MAX_BYTES + 1 })
    ).toMatchObject({ ok: false, code: 413 });
  });
});
