import { test } from "node:test";
import assert from "node:assert/strict";
import { safeNext } from "../src/routes/authRoutes.js";

// Açık yönlendirme denemeleri ana sayfaya düşmeli. [NEW-1]
test("safeNext dış adreslere yönlendirmez", () => {
  for (const bad of ["//evil.example", "/\\evil.example/x", "/\\/evil.example", "/\t/evil.example", "https://evil.example", "evil", "", "/auth/login", "/%2e%2e/auth/login"]) {
    assert.equal(safeNext(bad), "/", bad);
  }
});

test("safeNext panel içi yolları korur", () => {
  assert.equal(safeNext("/customers?q=ali&page=2"), "/customers?q=ali&page=2");
  assert.equal(safeNext("/users/abc#gecmis"), "/users/abc#gecmis");
});
