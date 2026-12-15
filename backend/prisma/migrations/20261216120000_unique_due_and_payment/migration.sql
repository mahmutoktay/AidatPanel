-- ARC-04: aynı daire/ay için tek aidat, aynı dekont+aidat için tek ödeme.
--
-- ÖNCE `node scripts/report-duplicates.js` çalıştırın. Mükerrer kayıt varsa bu
-- migration kasıtlı olarak hata verir (veri silmez); kayıtları elle birleştirin.

DO $$
DECLARE
  due_dups integer;
  pay_dups integer;
BEGIN
  SELECT count(*) INTO due_dups FROM (
    SELECT 1 FROM "Due" GROUP BY "apartmentId", "year", "month" HAVING count(*) > 1
  ) d;
  SELECT count(*) INTO pay_dups FROM (
    SELECT 1 FROM "DuePayment" WHERE "dekontId" IS NOT NULL
    GROUP BY "dekontId", "dueId" HAVING count(*) > 1
  ) p;
  IF due_dups > 0 OR pay_dups > 0 THEN
    RAISE EXCEPTION 'Mükerrer kayıt var (Due: %, DuePayment: %). Önce backend/scripts/report-duplicates.js çalıştırıp kayıtları temizleyin.', due_dups, pay_dups;
  END IF;
END $$;

-- Eski ikili indeks, yeni unique indeksin kapsamında.
DROP INDEX IF EXISTS "Due_apartmentId_year_month_idx";

CREATE UNIQUE INDEX "Due_apartmentId_year_month_key" ON "Due"("apartmentId", "year", "month");

-- dekontId NULL olan (elle girilen) ödemeler PostgreSQL'de birbirinden farklı sayılır.
CREATE UNIQUE INDEX "DuePayment_dekontId_dueId_key" ON "DuePayment"("dekontId", "dueId");
