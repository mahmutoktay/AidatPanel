import { parse } from "dotenv";
import {
  applyEnvUpdates,
  buildJwtUpdates,
  describeEnv,
  replaceDbPassword,
} from "../scripts/lib/envRotation.js";

const OLD = {
  JWT_SECRET: "eski-jwt-".repeat(5),
  REFRESH_TOKEN_SECRET: "eski-refresh-".repeat(4),
  ADMIN_JWT_SECRET: "eski-admin-".repeat(4),
};

describe("applyEnvUpdates [SEC-26]", () => {
  test("yalnız etkin satırı değiştirir; yorum, sıra ve CRLF korunur", () => {
    const text = "# JWT_SECRET=ornek\r\nPORT=4200\r\nJWT_SECRET=eski\r\nLAST=1\r\n";
    expect(applyEnvUpdates(text, { JWT_SECRET: "yeni" })).toBe(
      "# JWT_SECRET=ornek\r\nPORT=4200\r\nJWT_SECRET=yeni\r\nLAST=1\r\n"
    );
  });

  test("tekrar eden anahtarın hepsi değişir, eski değer dosyada kalmaz", () => {
    const out = applyEnvUpdates("A=eski1\nB=2\nexport A = 'eski2'\n", { A: "yeni" });
    expect(out).not.toMatch(/eski/);
    expect(parse(out)).toEqual({ A: "yeni", B: "2" });
  });

  test("eksik anahtar sona eklenir (sonda satır sonu olmasa da)", () => {
    expect(applyEnvUpdates("A=1", { B: "2" })).toBe("A=1\nB=2\n");
  });

  test("benzer adlı anahtara dokunmaz", () => {
    const out = applyEnvUpdates("ADMIN_JWT_SECRET=x\nJWT_SECRET=y\n", { JWT_SECRET: "z" });
    expect(parse(out)).toEqual({ ADMIN_JWT_SECRET: "x", JWT_SECRET: "z" });
  });

  test("özel karakterli değer aynen geri okunur", () => {
    const value = 'a#b $c"d&e';
    expect(parse(applyEnvUpdates("A=1\n", { A: value })).A).toBe(value);
  });

  test("geri okunamayan değerde hata verir ve değeri mesaja yazmaz", () => {
    let message = "";
    try {
      applyEnvUpdates("A=1\n", { A: "gizli'deger\nB=3" });
    } catch (e) {
      message = e.message;
    }
    expect(message).toMatch(/A/);
    expect(message).not.toMatch(/gizli/);
  });
});

describe("buildJwtUpdates [SEC-26]", () => {
  test("üç sır yeni, uzun ve birbirinden farklı", () => {
    const u = buildJwtUpdates(OLD, 0);
    const values = [u.JWT_SECRET, u.REFRESH_TOKEN_SECRET, u.ADMIN_JWT_SECRET];
    expect(new Set([...values, ...Object.values(OLD)]).size).toBe(6);
    for (const v of values) expect(v).toMatch(/^[0-9a-f]{96}$/);
  });

  test("TOTP anahtarı zaten varsa dokunmaz", () => {
    expect(buildJwtUpdates({ ...OLD, ADMIN_TOTP_ENC_KEY: "k".repeat(40) }, 2)).not.toHaveProperty("ADMIN_TOTP_ENC_KEY");
  });

  test("kayıtlı TOTP varsa eski etkin admin sırrı şifreleme anahtarı olur", () => {
    expect(buildJwtUpdates(OLD, 1).ADMIN_TOTP_ENC_KEY).toBe(OLD.ADMIN_JWT_SECRET);
    const { ADMIN_JWT_SECRET, ...noAdmin } = OLD;
    expect(buildJwtUpdates(noAdmin, 1).ADMIN_TOTP_ENC_KEY).toBe(OLD.JWT_SECRET);
  });

  test("kayıtlı TOTP yoksa yeni şifreleme anahtarı üretir", () => {
    expect(buildJwtUpdates(OLD, 0).ADMIN_TOTP_ENC_KEY).toMatch(/^[0-9a-f]{96}$/);
  });

  test("TOTP sayısı bilinmiyorsa reddeder", () => {
    for (const n of [undefined, NaN, -1, 1.5]) expect(() => buildJwtUpdates(OLD, n)).toThrow(/totp/i);
  });
});

describe("replaceDbPassword [SEC-26]", () => {
  test("yalnız şifre değişir; özel karakter ve parametreler korunur", () => {
    const out = new URL(replaceDbPassword("postgresql://aidat:p%40s%2Fs@127.0.0.1:5432/db?schema=public", "yeni/@1"));
    expect(decodeURIComponent(out.password)).toBe("yeni/@1");
    expect([out.username, out.host, out.pathname, out.search]).toEqual(["aidat", "127.0.0.1:5432", "/db", "?schema=public"]);
  });
});

describe("describeEnv [SEC-26]", () => {
  test("uzunluk ve tekrar bilgisini verir, değeri vermez", () => {
    const same = "cok-gizli-deger-".repeat(3);
    const rows = describeEnv({ JWT_SECRET: same, REFRESH_TOKEN_SECRET: same });
    expect(rows.find((r) => r.key === "REFRESH_TOKEN_SECRET")).toEqual({
      key: "REFRESH_TOKEN_SECRET", set: true, length: same.length, duplicateOf: "JWT_SECRET",
    });
    expect(rows.find((r) => r.key === "ADMIN_JWT_SECRET")).toEqual({
      key: "ADMIN_JWT_SECRET", set: false, length: 0, duplicateOf: null,
    });
    expect(JSON.stringify(rows)).not.toMatch(/gizli/);
  });
});
