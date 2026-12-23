// Run from the project root. This never prints or embeds the server token in the Apps Script.
import { createHash, randomBytes } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const id = process.argv[2];
if (!id || !/^[A-Za-z0-9_-]{20,}$/.test(id)) {
  throw new Error("Pass the spreadsheet ID as the first argument.");
}
const env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
let token = env.match(/^HEALTHCARE_SHEETS_TOKEN=([0-9a-f]{64})\s*$/m)?.[1];
if (!token) {
  if (/^HEALTHCARE_SHEETS_TOKEN=/m.test(env)) throw new Error("Unexpected token format in .env.local");
  token = randomBytes(32).toString("hex");
  appendFileSync(".env.local", `\nHEALTHCARE_SHEETS_TOKEN=${token}\n`, { mode: 0o600 });
}
const script = readFileSync(new URL("./healthcare.gs", import.meta.url), "utf8")
  .replace("__TOKEN_HASH__", createHash("sha256").update(token).digest("hex"))
  .replace("__SHEET_ID__", id);
mkdirSync(".healthcare", { recursive: true });
writeFileSync(".healthcare/Code.gs", script);
console.log("Prepared .healthcare/Code.gs. Add HEALTHCARE_SHEETS_URL to .env.local after deployment.");
