import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { grades, page } from "./generate-global-success-review-tests.mjs";

const output = path.resolve("downloads/de-on-tap-global-success");
await mkdir(output, { recursive: true });

for (const item of grades) {
  const file = `tuyen-tap-3-de-tieng-anh-lop-${item.grade}-global-success.html`;
  await writeFile(path.join(output, file), page(item), "utf8");
}

console.log("Generated 27 additional review tests for Grades 1-9");
