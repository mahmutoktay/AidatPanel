// ARC-04: unique indeksler eklenmeden önce mükerrer kayıtları listeler (yalnızca okur).
// Kullanım: cd backend && node scripts/report-duplicates.js
import "dotenv/config";
import { prisma } from "../src/config/db.js";

const dueDups = await prisma.$queryRaw`
  SELECT "apartmentId", "year", "month", count(*)::int AS adet, array_agg("id") AS ids
  FROM "Due" GROUP BY "apartmentId", "year", "month" HAVING count(*) > 1
  ORDER BY adet DESC, "year", "month"`;

const payDups = await prisma.$queryRaw`
  SELECT "dekontId", "dueId", count(*)::int AS adet, array_agg("id") AS ids
  FROM "DuePayment" WHERE "dekontId" IS NOT NULL
  GROUP BY "dekontId", "dueId" HAVING count(*) > 1
  ORDER BY adet DESC`;

console.log(`Mükerrer Due grupları: ${dueDups.length}`);
for (const r of dueDups) {
  console.log(`  daire=${r.apartmentId} ${r.year}/${r.month} adet=${r.adet} id'ler=${r.ids.join(",")}`);
}
console.log(`Mükerrer DuePayment grupları: ${payDups.length}`);
for (const r of payDups) {
  console.log(`  dekont=${r.dekontId} due=${r.dueId} adet=${r.adet} id'ler=${r.ids.join(",")}`);
}
console.log(
  dueDups.length + payDups.length === 0
    ? "Mükerrer yok: migration güvenle uygulanabilir."
    : "Mükerrer var: migration uygulanmadan önce elle birleştirilmeli."
);
await prisma.$disconnect();
