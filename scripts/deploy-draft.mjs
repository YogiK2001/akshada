// Publish this branch as a draft at https://yogik2001.github.io/akshada/<folder>/ without touching the live site:
// takes the current gh-pages branch, replaces only that folder and pushes on top (no force).
// Usage: npm run deploy:draft (folder shop-v3) or npm run deploy:draft -- <folder>
import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const FOLDER = process.argv[2] ?? "shop-v3";
if (!/^shop[a-z0-9-]*$/.test(FOLDER)) throw new Error(`Not a draft folder: ${FOLDER}`);
const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });
const out = (cmd) => execSync(cmd, { encoding: "utf8" }).trim();

const remote = out("git remote get-url origin");
const sha = out("git rev-parse --short HEAD");

run("npm run build", {
  env: { ...process.env, PAGES_BASE_PATH: `/akshada/${FOLDER}`, NEXT_PUBLIC_SITE_URL: "https://yogik2001.github.io", SITE_DRAFT: "1" },
});

const dir = mkdtempSync(path.join(tmpdir(), "akshada-draft-"));
try {
  const git = (c) => run(`git ${c}`, { cwd: dir });
  git(`clone -q --depth 1 --branch gh-pages "${remote}" .`);
  rmSync(path.join(dir, FOLDER), { recursive: true, force: true });
  cpSync("out", path.join(dir, FOLDER), { recursive: true });
  git("add -A");
  git(`commit -q -m "Shop draft ${sha}"`);
  git("push -q origin gh-pages");
  console.log(`Published the draft of ${sha} to /akshada/${FOLDER}/.`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
