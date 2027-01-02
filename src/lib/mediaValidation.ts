import type { GalleryCategory } from "@/types";

export const ALLOWED_GALLERY_CATEGORIES: Exclude<GalleryCategory, "All">[] = [
  "Home Training",
  "Fitness Activities",
  "Personal Training",
  "Exercise Demonstrations",
  "Training Environment",
];

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/heic",
  "image/heif",
];

export const ALLOWED_IMAGE_EXTENSIONS = [
  "jpg",
  "jpeg",
  "png",
  "webp",
  "avif",
  "heic",
  "heif",
];

export const ALLOWED_VIDEO_MIME_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-m4v",
];

export const ALLOWED_VIDEO_EXTENSIONS = ["mp4", "webm", "mov", "m4v"];

function parseLimitMb(raw: string | undefined, fallbackMb: number): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallbackMb;
  return parsed;
}

export function getMaxImageBytes(): number {
  const mb = parseLimitMb(
    typeof process !== "undefined" ? process.env.MAX_IMAGE_UPLOAD_MB : undefined,
    10
  );
  return Math.round(mb * 1024 * 1024);
}

export function getMaxVideoBytes(): number {
  const mb = parseLimitMb(
    typeof process !== "undefined" ? process.env.MAX_VIDEO_UPLOAD_MB : undefined,
    100
  );
  return Math.round(mb * 1024 * 1024);
}

export const MAX_IMAGE_BYTES = getMaxImageBytes();
export const MAX_VIDEO_BYTES = getMaxVideoBytes();

export function getFileExtension(fileName: string): string {
  const trimmed = fileName.trim().toLowerCase();
  const lastDot = trimmed.lastIndexOf(".");
  if (lastDot <= 0 || lastDot === trimmed.length - 1) return "";
  return trimmed.slice(lastDot + 1);
}

export function isValidGalleryCategory(
  value: unknown
): value is Exclude<GalleryCategory, "All"> {
  return (
    typeof value === "string" &&
    ALLOWED_GALLERY_CATEGORIES.includes(
      value as Exclude<GalleryCategory, "All">
    )
  );
}

export function validateMediaFile(
  mediaType: "image" | "video",
  mimeType: string,
  fileSize: number,
  fileName?: string
): string | null {
  if (!Number.isFinite(fileSize) || fileSize <= 0) {
    return "Invalid file size.";
  }

  const normalizedMime = mimeType.trim().toLowerCase();
  const ext = fileName ? getFileExtension(fileName) : "";

  if (mediaType === "image") {
    const maxBytes = getMaxImageBytes();
    if (!ALLOWED_IMAGE_MIME_TYPES.includes(normalizedMime)) {
      return "Unsupported photo format. Allowed: JPG, PNG, WebP, AVIF, HEIC.";
    }
    if (fileName && !ALLOWED_IMAGE_EXTENSIONS.includes(ext)) {
      return "Unsupported photo file extension. Allowed: .jpg, .jpeg, .png, .webp, .avif, .heic.";
    }
    if (fileSize > maxBytes) {
      const limitMb = (maxBytes / (1024 * 1024)).toFixed(0);
      return `Photo is too large. Maximum allowed size is ${limitMb} MB.`;
    }
    return null;
  }

  const maxBytes = getMaxVideoBytes();
  if (!ALLOWED_VIDEO_MIME_TYPES.includes(normalizedMime)) {
    return "Unsupported video format. Allowed: MP4, WebM, MOV.";
  }
  if (fileName && !ALLOWED_VIDEO_EXTENSIONS.includes(ext)) {
    return "Unsupported video file extension. Allowed: .mp4, .webm, .mov, .m4v.";
  }
  if (fileSize > maxBytes) {
    const limitMb = (maxBytes / (1024 * 1024)).toFixed(0);
    return `Video is too large. Maximum allowed size is ${limitMb} MB.`;
  }
  return null;
}

export function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
