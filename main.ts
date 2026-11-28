// WorldLedger v2 entry program (Node 22, standard library only).
// Copies app/ and screenshots/ beside this file into the output directory and
// writes dossier.json with the vendored make.fun library. The output directory
// is MAKEFUN_OUTPUT_DIR outside the grader, /output inside it — never a path
// hardcoded inside the repository, because the grader mounts the repo read-only.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(root, "app");
const shotsDir = join(root, "screenshots");

if (!existsSync(join(appDir, "index.html"))) throw new Error("app/index.html is missing");
if (!existsSync(join(shotsDir))) throw new Error("screenshots/ is missing");
const shots = readdirSync(shotsDir).filter((f) => statSync(join(shotsDir, f)).isFile());
if (shots.length < 3 || shots.length > 4) throw new Error(`need 3-4 screenshots, found ${shots.length}`);

mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

// Read-back self-check: the dossier we just wrote must parse, name the site,
// and account for every screenshot and app file we copied in.
const back = JSON.parse(readFileSync(join(outDir, "dossier.json"), "utf8"));
if (typeof back !== "object" || back === null) throw new Error("dossier.json did not parse");
const backText = readFileSync(join(outDir, "dossier.json"), "utf8");
for (const needle of ["WorldLedger", "app/index.html", "app/data.js", "app/app.js", "app/style.css"]) {
  if (!backText.includes(needle)) throw new Error(`dossier is missing ${needle}`);
}
for (const shot of shots) {
  if (!existsSync(join(outDir, "screenshots", shot))) throw new Error(`screenshot ${shot} missing from output`);
  if (!backText.includes(shot)) throw new Error(`dossier does not list screenshot ${shot}`);
}
const copiedApp = readdirSync(join(outDir, "app"));
if (copiedApp.length < 4) throw new Error(`app/ copy incomplete: ${copiedApp.length} files`);
console.log(`WorldLedger v2: ${shots.length} screenshots, dossier ${dossier.length} bytes -> ${outDir}`);
