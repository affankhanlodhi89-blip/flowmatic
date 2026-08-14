import { cp, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "client");
const target = path.join(root, "client-cloudflare");
const excludedAsset = path.join("public", "assets", "lead-qualification-n8n-workflow.mp4");

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

await cp(source, target, {
  recursive: true,
  filter: (entry) => {
    const relative = path.relative(source, entry);
    return relative !== excludedAsset;
  },
});

try {
  await stat(path.join(target, excludedAsset));
  throw new Error("The oversized workflow video was copied into the Cloudflare build source.");
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

console.log("Prepared Cloudflare Pages source without the oversized local workflow video.");
