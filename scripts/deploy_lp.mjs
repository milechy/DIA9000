// scripts/deploy_lp.mjs
// Usage:
//   node scripts/deploy_lp.mjs --tenant jowa --lp organic-course-main --source ./content/lp_content.new.json --target ./content/lp_content.json
//   node scripts/deploy_lp.mjs --tenant jowa --lp organic-course-main --source ./content/lp_content.json --target ./content/lp_content.json   (上書き動作確認用)

import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
      args[key] = val;
    }
  }
  return args;
}

function nowTokyoISO() {
  // 簡易：JST固定の表示用（厳密なTZ変換が必要なら後で）
  const d = new Date();
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  return jst.toISOString().replace("Z", "+09:00");
}

function sha256(text) {
  return crypto.createHash("sha256").update(text).digest("hex");
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function pickAllowedContent(content) {
  // AIが触って良いフィールドのみを deploy 対象とする（安全柵）
  const allowed = ["headline", "subcopy", "body", "cta_text", "faq", "microcopy"];
  const out = {};
  for (const k of allowed) {
    if (Object.prototype.hasOwnProperty.call(content, k)) out[k] = content[k];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv);

  const tenantId = args.tenant || "unknown_tenant";
  const lpId = args.lp || "unknown_lp";
  const sourcePath = args.source;
  const targetPath = args.target;

  if (!sourcePath || !targetPath) {
    console.error("Missing required args: --source and --target");
    process.exit(1);
  }

  const historyDir = path.join("history", lpId);
  const logDir = "logs";
  const logFile = path.join(logDir, "deploy.log");

  await ensureDir(historyDir);
  await ensureDir(logDir);

  // Read target (current) if exists
  let currentRaw = null;
  try {
    currentRaw = await fs.readFile(targetPath, "utf-8");
  } catch (_) {
    // first deploy: no current file
  }

  // Backup current
  if (currentRaw) {
    const currentHash = sha256(currentRaw).slice(0, 12);
    const backupName = `${Date.now()}_backup_${currentHash}.json`;
    await fs.writeFile(path.join(historyDir, backupName), currentRaw, "utf-8");
  }

  // Read source
  const sourceRaw = await fs.readFile(sourcePath, "utf-8");
  const sourceHash = sha256(sourceRaw).slice(0, 12);

  // Validate JSON
  let sourceJson;
  try {
    sourceJson = JSON.parse(sourceRaw);
  } catch (e) {
    throw new Error(`Invalid JSON in source: ${e.message}`);
  }

  // Enforce tenant/lp consistency (soft check)
  const meta = sourceJson.meta || {};
  if (meta.tenant_id && meta.tenant_id !== tenantId) {
    throw new Error(`tenant mismatch: meta.tenant_id=${meta.tenant_id} but --tenant=${tenantId}`);
  }
  if (meta.lp_id && meta.lp_id !== lpId) {
    throw new Error(`lp mismatch: meta.lp_id=${meta.lp_id} but --lp=${lpId}`);
  }

  // Hard safety: only update allowed fields in .content
  const safeJson = {
    ...sourceJson,
    meta: {
      ...(sourceJson.meta || {}),
      tenant_id: tenantId,
      lp_id: lpId,
      updated_at: nowTokyoISO(),
      version: sourceJson.meta?.version || "v1",
      source: sourceJson.meta?.source || "deploy_script"
    },
    content: pickAllowedContent(sourceJson.content || {})
  };

  const outputRaw = JSON.stringify(safeJson, null, 2);

  // Write target
  await fs.writeFile(targetPath, outputRaw, "utf-8");

  // Write deploy record
  const record = {
    ts: nowTokyoISO(),
    tenant_id: tenantId,
    lp_id: lpId,
    source_path: sourcePath,
    target_path: targetPath,
    source_hash: sourceHash,
    wrote_bytes: Buffer.byteLength(outputRaw, "utf-8")
  };

  await fs.appendFile(logFile, JSON.stringify(record) + "\n", "utf-8");

  console.log("DEPLOY OK");
  console.log(record);
}

main().catch((e) => {
  console.error("DEPLOY FAILED");
  console.error(e?.stack || e?.message || String(e));
  process.exit(1);
});