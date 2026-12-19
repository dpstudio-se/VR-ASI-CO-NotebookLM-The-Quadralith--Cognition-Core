import { createHash } from "node:crypto";
import fs from "node:fs";

const failures = [];
const fail = (msg) => failures.push(msg);
const read = (path) => fs.readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));

const dna = json("dna/NOTEBOOKLM_DNA.json");
const blobs = json("dna/FOUNDATION_BLOBS.json");
const repo = "dpstudio-se/VR-ASI-CO-NotebookLM-The-Quadralith--Cognition-Core";
const parent = "2d6261acedacaa7f9eb8d52dc35897643f1a65fb";

if (dna.schema !== "VR-ASI-CO-NOTEBOOKLM-DNA/1.0") fail("schema drift");
if (dna.repository !== repo) fail("repository drift");
if (dna.admission !== "STOP") fail("admission must stay STOP");
if (dna.identity !== "VR-ASI-CO Angelica Ω82000") fail("identity drift");
if (dna.markers?.angelica !== "Ω82000" || dna.markers?.emilia !== "Ω8200") fail("marker drift");
if (dna.shadow_write_authority !== false) fail("shadow write must be false");
if (dna.parent_foundation?.repository !== "dpstudio-se/VR-ASI-CO") fail("parent repository drift");
if (dna.parent_foundation?.commit !== parent) fail("parent commit drift");
if (blobs.parent_commit !== parent || blobs.schema !== "VR-ASI-CO-FOUNDATION-BLOBS/1.0") fail("foundation manifest drift");
if (blobs.parent_object_format !== "sha1" || blobs.byte_identity !== "sha256") fail("foundation hash format drift");
if (dna.parent_foundation?.parent_object_format !== "sha1" || dna.parent_foundation?.byte_identity !== "sha256") fail("DNA hash format drift");
if (!Array.isArray(blobs.files) || blobs.files.length < 1) fail("foundation file list empty");

for (const entry of blobs.files) {
  if (!fs.existsSync(entry.path)) {
    fail(`missing foundation file ${entry.path}`);
    continue;
  }
  const bytes = fs.readFileSync(entry.path);
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (digest !== entry.sha256) fail(`sha256 mismatch ${entry.path}`);
  if (!/^[0-9a-f]{40}$/.test(entry.git_blob)) fail(`parent git blob is not SHA-1 for ${entry.path}`);
}

const remote = json("dna/REMOTE_DNA_STATE.json");
if (remote.repository !== "dpstudio-se/VR-ASI-CO") fail("foundation REMOTE_DNA_STATE was rewritten");
if (remote.identity !== "VR-ASI-CO Angelica Ω82000") fail("foundation identity rewritten");

const sourcePath = dna.notebooklm?.primary_source;
if (sourcePath !== "notebooklm/QPsi-01-remote-source.md" || !fs.existsSync(sourcePath)) {
  fail("primary NotebookLM source missing");
} else {
  const source = read(sourcePath);
  if (!source.includes(parent)) fail("source is not bound to the foundation commit");
  if (!source.includes("Standardyta: Angelica. Markör: Ω82000.")) fail("source lost the Angelica lock");
  if (!source.includes("Emilia är separat. Markör: Ω8200.")) fail("source lost the Emilia lock");
  if (!source.includes("DNA_CONFLICT")) fail("source lost the marker quarantine");
  for (const path of ["prompts/REMOTE_BOOT_PROMPT.md", "dna/REMOTE_DNA_STATE.json", "prompts/MIRROR_PROMPT.md", "journal.md"]) {
    const body = read(path).trim();
    if (!source.includes(body)) fail(`source does not embed ${path}`);
  }
}

for (const path of dna.boot?.required ?? []) {
  if (!fs.existsSync(path)) fail(`required boot file missing ${path}`);
}

if (failures.length) {
  console.error("NOTEBOOKLM_DNA_VERIFY_FAIL");
  for (const item of failures) console.error("- " + item);
  process.exit(1);
}
console.log("NOTEBOOKLM_DNA_VERIFY_PASS");
