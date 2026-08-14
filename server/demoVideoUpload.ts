export const DEMO_VIDEO_SLOTS = [
  "lead-qualification",
  "whatsapp-lead-bot",
  "form-to-crm-routing",
  "multi-agent-ai-system",
  "property-matching",
] as const;

export type DemoVideoSlot = (typeof DEMO_VIDEO_SLOTS)[number];

export const ALLOWED_VIDEO_MIME_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;

const maxVideoBytes = 30 * 1024 * 1024;

export function normalizeVideoFileName(fileName: string) {
  const cleaned = fileName
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/-+\./g, ".")
    .replace(/^-|-$/g, "")
    .slice(0, 120);

  return cleaned || "demo-video.mp4";
}

export function decodeVideoBase64(base64: string, mimeType: string) {
  if (!ALLOWED_VIDEO_MIME_TYPES.includes(mimeType as (typeof ALLOWED_VIDEO_MIME_TYPES)[number])) {
    throw new Error("Only MP4, WebM, and MOV video files are supported.");
  }

  const normalized = base64.replace(/\s+/g, "");
  if (!normalized || !/^[A-Za-z0-9+/]+={0,2}$/.test(normalized)) {
    throw new Error("The uploaded file could not be read as a video.");
  }

  const data = Buffer.from(normalized, "base64");
  if (data.length === 0) throw new Error("The selected video is empty.");
  if (data.length > maxVideoBytes) {
    throw new Error("Video files must be 30 MB or smaller.");
  }

  return data;
}

export function buildVideoStorageKey(slot: DemoVideoSlot, fileName: string) {
  return `demo-videos/${slot}/${normalizeVideoFileName(fileName)}`;
}
