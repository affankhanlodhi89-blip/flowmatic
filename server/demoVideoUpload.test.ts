import { describe, expect, it } from "vitest";
import { buildVideoStorageKey, decodeVideoBase64, normalizeVideoFileName } from "./demoVideoUpload";

describe("durable demo video upload helpers", () => {
  it("normalizes a user-provided filename for storage", () => {
    expect(normalizeVideoFileName(" My workflow (final)!.mp4 ")).toBe("My-workflow-final.mp4");
    expect(buildVideoStorageKey("lead-qualification", "workflow demo.mp4")).toBe("demo-videos/lead-qualification/workflow-demo.mp4");
  });

  it("decodes valid MP4 content and rejects unsupported file types", () => {
    expect(decodeVideoBase64("dmlkZW8=", "video/mp4").toString()).toBe("video");
    expect(() => decodeVideoBase64("dmlkZW8=", "application/pdf")).toThrow("Only MP4, WebM, and MOV");
  });
});
