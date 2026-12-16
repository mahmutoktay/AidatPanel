/**
 * Zod 3 için Türkçe varsayılan hata metinleri [ERR-08].
 *
 * Şemada özel mesaj verilen kurallar (`.min(2, "İsim ...")`) bu haritayı kullanmaz;
 * yalnız mesajsız kurallarda İngilizce varsayılan ("Required", "Expected string,
 * received number", "Invalid uuid") yerine sade Türkçe döner. `validate()`
 * middleware'i bu modülü yükler; harita süreç genelinde bir kez kurulur.
 */
import { z, ZodIssueCode } from "zod";

const GENERIC = "Girilen bilgi geçersiz. Kontrol edip tekrar deneyin.";

function tooSmall(issue) {
  const min = Number(issue.minimum);
  switch (issue.type) {
    case "string":
      if (min <= 1) return "Bu alan boş bırakılamaz.";
      return issue.exact ? `Tam ${min} karakter girin.` : `En az ${min} karakter girin.`;
    case "number":
    case "bigint":
      return issue.inclusive
        ? `Değer en az ${min} olmalıdır.`
        : `Değer ${min} sayısından büyük olmalıdır.`;
    case "array":
    case "set":
      if (min <= 1) return "En az bir seçim yapın.";
      return `En az ${min} seçim yapın.`;
    case "date":
      return "Tarih çok erken. Kontrol edip tekrar deneyin.";
    default:
      return GENERIC;
  }
}

function tooBig(issue) {
  const max = Number(issue.maximum);
  switch (issue.type) {
    case "string":
      return issue.exact ? `Tam ${max} karakter girin.` : `En fazla ${max} karakter girebilirsiniz.`;
    case "number":
    case "bigint":
      return issue.inclusive
        ? `Değer en fazla ${max} olabilir.`
        : `Değer ${max} sayısından küçük olmalıdır.`;
    case "array":
    case "set":
      return `En fazla ${max} seçim yapabilirsiniz.`;
    case "date":
      return "Tarih çok ileri. Kontrol edip tekrar deneyin.";
    default:
      return GENERIC;
  }
}

function invalidType(issue) {
  if (issue.received === "undefined" || issue.received === "null") {
    return "Zorunlu bir alan boş bırakıldı.";
  }
  switch (issue.expected) {
    case "number":
    case "bigint":
    case "integer":
      return "Bu alana bir sayı girin.";
    case "date":
      return "Geçerli bir tarih girin.";
    case "boolean":
      return "Evet ya da hayır seçin.";
    default:
      return GENERIC;
  }
}

function invalidString(issue) {
  switch (issue.validation) {
    case "email":
      return "Geçerli bir e-posta adresi girin.";
    case "url":
      return "Geçerli bir bağlantı girin.";
    case "uuid":
    case "cuid":
    case "cuid2":
    case "ulid":
      return "Seçilen kayıt bulunamadı. Listeyi yenileyip tekrar deneyin.";
    case "datetime":
    case "date":
    case "time":
      return "Geçerli bir tarih girin.";
    default:
      return GENERIC;
  }
}

/** @type {import("zod").ZodErrorMap} */
export function turkishErrorMap(issue) {
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      return { message: invalidType(issue) };
    case ZodIssueCode.invalid_string:
      return { message: invalidString(issue) };
    case ZodIssueCode.too_small:
      return { message: tooSmall(issue) };
    case ZodIssueCode.too_big:
      return { message: tooBig(issue) };
    case ZodIssueCode.invalid_enum_value:
    case ZodIssueCode.invalid_literal:
    case ZodIssueCode.invalid_union:
    case ZodIssueCode.invalid_union_discriminator:
      return { message: "Seçilen değer geçersiz. Listeden bir seçenek seçin." };
    case ZodIssueCode.invalid_date:
      return { message: "Geçerli bir tarih girin." };
    case ZodIssueCode.not_multiple_of:
    case ZodIssueCode.not_finite:
      return { message: "Girilen sayı geçersiz." };
    case ZodIssueCode.unrecognized_keys:
      return { message: "Gönderilen bilgilerde tanınmayan bir alan var." };
    case ZodIssueCode.custom:
      return { message: GENERIC };
    default:
      return { message: GENERIC };
  }
}

z.setErrorMap(turkishErrorMap);
