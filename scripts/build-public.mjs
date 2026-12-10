import { execFileSync } from "node:child_process";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const stage = mkdtempSync(join(tmpdir(), "byahram-public-"));
const publish = mkdtempSync(join(root, ".public-build-"));
const destination = join(root, "out-public");
const backup = join(publish, "previous");
const files = [
  "package.json", "package-lock.json", "next.config.ts", "tsconfig.json", "public-documents.json",
  "app/layout.tsx", "app/page.tsx", "app/globals.css", "app/main.css", "app/theme-toggle.tsx",
];

try {
  mkdirSync(join(stage, "app"));
  mkdirSync(join(stage, "public", "documents"), { recursive: true });
  for (const path of files) cpSync(join(root, path), join(stage, path));

  const documents = JSON.parse(readFileSync(join(root, "public-documents.json"), "utf8"));
  for (const filename of Object.values(documents)) {
    if (!/^ahramkim_[a-z-]+\.pdf$/.test(filename)) throw new Error(`Invalid public document name: ${filename}`);
    const path = join(root, "public", "documents", filename);
    const info = lstatSync(path, { throwIfNoEntry: false });
    if (!info) continue;
    if (!info.isFile()) throw new Error(`Expected a regular public PDF: ${filename}`);
    cpSync(path, join(stage, "public", "documents", filename));
  }

  const options = { cwd: stage, stdio: "inherit", env: { ...process.env, BYAHRAM_PUBLIC_BUILD: "1" } };
  execFileSync("npm", ["ci", "--prefer-offline"], options);
  execFileSync("npm", ["run", "build"], options);
  const built = join(stage, "out");
  if (!existsSync(join(built, "index.html")) || ["portfolio", "resume"].some((route) => existsSync(join(built, route)))) {
    throw new Error("Unexpected public route output.");
  }
  writeFileSync(join(built, ".nojekyll"), "");
  const ready = join(publish, "ready");
  cpSync(built, ready, { recursive: true });
  if (existsSync(destination)) renameSync(destination, backup);
  try {
    renameSync(ready, destination);
  } catch (error) {
    if (existsSync(backup)) renameSync(backup, destination);
    throw error;
  }
  console.log("Public static files are ready in out-public/.");
} finally {
  rmSync(stage, { recursive: true, force: true });
  if (!existsSync(backup) || existsSync(destination)) rmSync(publish, { recursive: true, force: true });
}
