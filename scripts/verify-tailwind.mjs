import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function findCssFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return findCssFiles(full);
    return entry.name.endsWith(".css") ? [full] : [];
  });
}

try {
  execSync("npm run build", { stdio: "inherit", cwd: root });
} catch {
  console.error("Build failed — cannot verify Tailwind output.");
  process.exit(1);
}

const files = findCssFiles(join(root, ".next/static/css"));
if (!files.length) {
  console.error("No compiled CSS found under .next/static/css");
  process.exit(1);
}

const combined = files.map((f) => readFileSync(f, "utf8")).join("\n");
const checks = [
  [/@layer utilities/, "@layer utilities"],
  [/\.flex\b/, ".flex utility"],
  [/\.bg-gxarha-red\b|\.text-gxarha-red\b/, "gxarha brand utilities"],
];

for (const [pattern, label] of checks) {
  if (!pattern.test(combined)) {
    console.error(`Missing ${label} in compiled CSS`);
    process.exit(1);
  }
}

console.log("✅ Tailwind verification passed");
