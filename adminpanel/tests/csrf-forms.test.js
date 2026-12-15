// Her POST formunun kendi içinde _csrf alanı olmalı ve HTML bozuk olmamalı [SEC-11].
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const viewsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/views");

function ejsFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? ejsFiles(path.join(dir, e.name)) : e.name.endsWith(".ejs") ? [path.join(dir, e.name)] : []
  );
}

for (const file of ejsFiles(viewsDir)) {
  test(`${path.relative(viewsDir, file)}: POST formları _csrf içerir`, () => {
    // EJS etiketlerini (içlerindeki '>' dahil) çıkar, geriye düz HTML kalsın.
    const html = fs.readFileSync(file, "utf8").replace(/<%[\s\S]*?%>/g, "X");
    for (const m of html.matchAll(/<form\b([^>]*)>/gi)) {
      const attrs = m[1];
      assert.equal((attrs.match(/"/g) || []).length % 2, 0, `bozuk form etiketi: ${m[0]}`);
      if (!/method\s*=\s*["']post["']/i.test(attrs)) continue;
      const end = html.indexOf("</form>", m.index);
      assert.ok(end > -1, `kapanmayan form: ${m[0]}`);
      const body = html.slice(m.index, end);
      assert.match(body, /name="_csrf"/, `_csrf eksik: ${m[0]}`);
    }
  });
}
