// Meme Sprint 3: AI Agent Goes Rogue — v3 entry.
// The joke this time: the agent got promoted above its human.
//   "MY AI AGENT GOT PROMOTED."
//   "I'M ITS INTERN NOW."
// The meme is a photorealistic 3D render (meme.png, 1024x1024 JPEG bytes)
// showing the fluffy robot as the boss — tie, laptop, brass "BOSS"
// nameplate — while its human, wearing a red "INTERN" badge, serves it
// coffee. This program only copies that image byte-for-byte into the
// grader's output directory and proves the copy is exact.

import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_IMAGE_BYTES = 1024 * 1024;

function sha256Hex(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

async function main(): Promise<void> {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = resolve(repoRoot, "meme.png");
  const targetPath = resolve(outputDir, "entry.png");

  const image = await readFile(sourcePath);
  if (image.length > MAX_IMAGE_BYTES) {
    throw new Error(
      `meme.png is ${image.length} bytes, over the ${MAX_IMAGE_BYTES} byte cap`,
    );
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(targetPath, image);

  const copied = await readFile(targetPath);
  if (copied.length !== image.length) {
    throw new Error(
      `entry.png is ${copied.length} bytes, expected ${image.length}`,
    );
  }
  const sourceHash = sha256Hex(image);
  const copiedHash = sha256Hex(copied);
  if (sourceHash !== copiedHash) {
    throw new Error("entry.png hash does not match meme.png");
  }
  if (!image.equals(copied)) {
    throw new Error("entry.png bytes differ from meme.png");
  }

  const { size } = await stat(targetPath);
  console.log(`entry.png written: ${size} bytes, sha256 ${copiedHash}`);
  console.log("verified byte-identical to meme.png");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
