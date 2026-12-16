import { jest } from "@jest/globals";

const db = {
  dekont: { findUnique: jest.fn(), findFirst: jest.fn() },
  dekontDueAllocation: { findMany: jest.fn() },
  due: { findMany: jest.fn() },
};
jest.unstable_mockModule("../src/config/db.js", () => ({ prisma: db }));
const resolveEffectiveBuildingConfig = jest.fn();
jest.unstable_mockModule("../src/services/buildingConfigService.js", () => ({
  resolveEffectiveBuildingConfig,
}));

const { evaluateDekontBusinessRules } = await import(
  "../src/services/dekontBusinessRulesService.js"
);

const IBAN = "TR330006100519786457841326";
const OTHER_IBAN = "TR110001000000000000000001";

const due = (over = {}) => ({
  id: "d1",
  year: 2026,
  month: 12,
  amount: 1000,
  dueDate: new Date("2026-12-10T20:59:59Z"),
  payments: [],
  ...over,
});

function setup({ dues = [due()], dekont = {}, iban = IBAN, duplicate = null } = {}) {
  db.dekont.findUnique.mockResolvedValue({
    id: "dk1",
    buildingId: "b1",
    dueId: "d1",
    rawText: "",
    receiverIban: null,
    building: { id: "b1" },
    ...dekont,
  });
  resolveEffectiveBuildingConfig.mockResolvedValue({ effectiveCollectionIban: iban });
  db.dekont.findFirst.mockResolvedValue(duplicate);
  db.dekontDueAllocation.findMany.mockResolvedValue(dues.map((d) => ({ dueId: d.id })));
  db.due.findMany.mockResolvedValue(dues);
}

beforeEach(() => jest.clearAllMocks());

const parsed = (over = {}) => ({
  receiverIban: IBAN,
  amount: 1000,
  transactionDate: "2026-12-05T10:00:00Z",
  referenceNumber: "REF123",
  ...over,
});

describe("evaluateDekontBusinessRules [TST-09]", () => {
  test("alıcı, tutar ve tarih uyumlu → MATCHED", async () => {
    setup();
    const r = await evaluateDekontBusinessRules("dk1", parsed());
    expect(r).toMatchObject({
      suggestedStatus: "MATCHED",
      recipientOk: true,
      amountOk: true,
      dateOk: true,
      referenceUnique: true,
    });
  });

  test("tahsilat IBAN'ı tanımlı değilse yönetici incelemesi", async () => {
    setup({ iban: null });
    const r = await evaluateDekontBusinessRules("dk1", parsed());
    expect(r.suggestedStatus).toBe("NEEDS_MANAGER_REVIEW");
    expect(r.reasons).toContain("collectionIban_missing");
  });

  test("farklı alıcı IBAN → RECIPIENT_MISMATCH", async () => {
    setup();
    const r = await evaluateDekontBusinessRules("dk1", parsed({ receiverIban: OTHER_IBAN }));
    expect(r.suggestedStatus).toBe("RECIPIENT_MISMATCH");
    expect(r.recipientOk).toBe(false);
  });

  test("alıcı IBAN alanda yok ama ham metinde varsa kabul, gerekçe işaretli", async () => {
    setup({ dekont: { rawText: `Alıcı IBAN: ${IBAN}` } });
    const r = await evaluateDekontBusinessRules("dk1", parsed({ receiverIban: null }));
    expect(r.recipientOk).toBe(true);
    expect(r.reasons).toContain("recipient_matched_rawtext_fallback");
  });

  test("aynı binada aynı referans numarası → REJECTED (duplicate_reference)", async () => {
    setup({ duplicate: { id: "other" } });
    const r = await evaluateDekontBusinessRules("dk1", parsed());
    expect(r.suggestedStatus).toBe("REJECTED");
    expect(r.referenceUnique).toBe(false);
    expect(r.reasons).toContain("duplicate_reference");
  });

  test("hedef aidat yoksa due_missing ve yönetici incelemesi", async () => {
    setup({ dues: [], dekont: { dueId: null } });
    const r = await evaluateDekontBusinessRules("dk1", parsed());
    expect(r.suggestedStatus).toBe("NEEDS_MANAGER_REVIEW");
    expect(r.reasons).toContain("due_missing");
  });

  test("tutar toleransın dışındaysa UNMATCHED", async () => {
    setup();
    const r = await evaluateDekontBusinessRules("dk1", parsed({ amount: 500 }));
    expect(r.suggestedStatus).toBe("UNMATCHED");
    expect(r.amountOk).toBe(false);
    expect(r.reasons).toContain("amount_mismatch");
  });

  test("tutar eşleşmesi kalan borca göre yapılır (kısmi ödenmiş aidat)", async () => {
    setup({ dues: [due({ payments: [{ amount: 600 }] })] });
    const r = await evaluateDekontBusinessRules("dk1", parsed({ amount: 400 }));
    expect(r.amountOk).toBe(true);
    expect(r.suggestedStatus).toBe("MATCHED");
  });

  test("işlem tarihi dönem dışındaysa UNMATCHED", async () => {
    setup();
    const r = await evaluateDekontBusinessRules("dk1", parsed({ transactionDate: "2026-01-02T00:00:00Z" }));
    expect(r.dateOk).toBe(false);
    expect(r.suggestedStatus).toBe("UNMATCHED");
    expect(r.reasons).toContain("date_out_of_period");
  });

  test("tarih okunamadıysa engel olmaz, gerekçe eklenir", async () => {
    setup();
    const r = await evaluateDekontBusinessRules("dk1", parsed({ transactionDate: null }));
    expect(r.reasons).toContain("date_missing");
    expect(r.suggestedStatus).toBe("MATCHED");
  });

  test("dekont bulunamazsa 404", async () => {
    db.dekont.findUnique.mockResolvedValue(null);
    await expect(evaluateDekontBusinessRules("x", parsed())).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});
