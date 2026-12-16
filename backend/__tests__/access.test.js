import { jest } from "@jest/globals";

// Tiny in-memory tables: findFirst honours every key in `where`, so dropping
// the `managerId` filter from a helper makes these tests fail. [TST-03]
const tables = {
  building: [{ id: "b1", managerId: "m1" }],
  site: [{ id: "s1", managerId: "m1" }],
  user: [
    { id: "r1", role: "RESIDENT", deletedAt: null, apartmentId: "a1" },
    { id: "r2", role: "RESIDENT", deletedAt: null, apartmentId: "a2" },
  ],
  apartment: [{ id: "a1" }, { id: "a2" }],
  ticket: [{ id: "t1", userId: "r1", apartment: { buildingId: "b1", building: { managerId: "m1" } } }],
  expense: [{ id: "e1", building: { managerId: "m1" } }],
  siteExpense: [{ id: "se1", site: { managerId: "m1" } }],
};
const matches = (row, where) =>
  Object.entries(where).every(([k, v]) => row[k] === v);
const model = (name) => ({
  findFirst: async ({ where }) => tables[name].find((r) => matches(r, where)) ?? null,
  findUnique: async ({ where }) => tables[name].find((r) => r.id === where.id) ?? null,
});

jest.unstable_mockModule("../src/config/db.js", () => ({
  prisma: Object.fromEntries(Object.keys(tables).map((n) => [n, model(n)])),
}));

const access = await import("../src/utils/access.js");

const rejectsWith = (promise, statusCode) =>
  expect(promise).rejects.toMatchObject({ statusCode });

describe("ownership helpers [TST-03]", () => {
  test("building: owner passes, another manager gets 404", async () => {
    await expect(access.assertManagerOwnsBuilding("b1", "m1")).resolves.toMatchObject({ id: "b1" });
    await rejectsWith(access.assertManagerOwnsBuilding("b1", "m2"), 404);
  });

  test("site: owner passes, another manager gets 404", async () => {
    await expect(access.assertManagerOwnsSite("s1", "m1")).resolves.toMatchObject({ id: "s1" });
    await rejectsWith(access.assertManagerOwnsSite("s1", "m2"), 404);
  });

  test("expense and site expense: another manager gets 404", async () => {
    await expect(access.assertManagerOwnsExpense("e1", "m1")).resolves.toBeTruthy();
    await rejectsWith(access.assertManagerOwnsExpense("e1", "m2"), 404);
    await expect(access.assertManagerOwnsSiteExpense("se1", "m1")).resolves.toBeTruthy();
    await rejectsWith(access.assertManagerOwnsSiteExpense("se1", "m2"), 404);
  });

  test("ticket: author and building manager pass; other resident/manager get 404", async () => {
    await expect(access.assertCanAccessTicket("t1", { id: "r1", role: "RESIDENT" })).resolves.toBeTruthy();
    await expect(access.assertCanAccessTicket("t1", { id: "m1", role: "MANAGER" })).resolves.toBeTruthy();
    await rejectsWith(access.assertCanAccessTicket("t1", { id: "r2", role: "RESIDENT" }), 404);
    await rejectsWith(access.assertCanAccessTicket("t1", { id: "m2", role: "MANAGER" }), 404);
    // A resident whose id equals the manager id must not pass as manager.
    await rejectsWith(access.assertCanAccessTicket("t1", { id: "m1", role: "RESIDENT" }), 404);
  });

  test("resident apartment: own apartment passes, neighbour's gets 403", async () => {
    await expect(access.assertResidentOwnsApartment("a1", "r1")).resolves.toMatchObject({ id: "a1" });
    await rejectsWith(access.assertResidentOwnsApartment("a2", "r1"), 403);
  });
});
