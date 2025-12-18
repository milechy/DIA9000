// scripts/rollback_lp.mjs
// Usage:
//   node scripts/rollback_lp.mjs --lp organic-course-main --target ./content/lp_content.json

import fs from "node:fs/promises";
import path from "node:path";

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

async function main() {
  const args = parseArgs(process.argv);
  const lpId = args.lp;
  const targetPath = args.target;

  if (!lpId || !targetPath) {
    console.error("Missing required args: --lp and --target");
    process.exit(1);
  }

  const historyDir = path.join("history", lpId);

  let files;
  try {
    files = await fs.readdir(historyDir);
  } catch {
    throw new Error(`History dir not found: ${historyDir}`);
  }

  const backups = files
    .filter((f) => f.includes("_backup_") && f.endsWith(".json"))
    .sort(); // timestamp prefixなので文字列sortでOK

  if (backups.length === 0) {
    throw new Error(`No backups found in ${historyDir}`);
  }

  const latest = backups[backups.length - 1];
  const backupPath = path.join(historyDir, latest);

  const raw = await fs.readFile(backupPath, "utf-8");
  await fs.writeFile(targetPath, raw, "utf-8");

  console.log("ROLLBACK OK");
  console.log({ lp_id: lpId, restored_from: backupPath, target_path: targetPath });
}

main().catch((e) => {
  console.error("ROLLBACK FAILED");
  console.error(e?.stack || e?.message || String(e));
  process.exit(1);
});