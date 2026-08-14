const allowedVideoTypes = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const maxVideoBytes = 30 * 1024 * 1024;

export async function prepareDemoVideoUpload(file: File) {
  if (!allowedVideoTypes.has(file.type)) {
    throw new Error("Choose an MP4, WebM, or MOV video file.");
  }

  if (file.size === 0) throw new Error("The selected video is empty.");
  if (file.size > maxVideoBytes) throw new Error("Video files must be 30 MB or smaller.");

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The selected video could not be read."));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });

  const base64 = dataUrl.split(",")[1];
  if (!base64) throw new Error("The selected video could not be prepared for upload.");

  return {
    fileName: file.name,
    mimeType: file.type as "video/mp4" | "video/webm" | "video/quicktime",
    base64,
  };
}
