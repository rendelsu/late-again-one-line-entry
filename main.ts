import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const entry = "Sorry I'm late; the revolving door kept returning me to the lobby, unconvinced I work here.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, entry + "\n", "utf8");
chmodSync(outFile, 0o644);
