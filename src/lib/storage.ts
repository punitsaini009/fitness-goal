import crypto from "crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getFileExtension } from "@/lib/mediaValidation";

export const MEDIA_BUCKET = "goal-fitness-media";
export const SIGNED_URL_TTL_SECONDS = 3600; // 1 hour

export function buildStoragePath(
  mediaType: "image" | "video",
  originalFileName: string
): string {
  const folder = mediaType === "video" ? "videos" : "photos";
  const rawExt = getFileExtension(originalFileName);
  const safeExt = rawExt.replace(/[^a-z0-9]/g, "") || (mediaType === "video" ? "mp4" : "jpg");
  return `${folder}/${crypto.randomUUID()}.${safeExt}`;
}

export function isValidStoragePath(path: string): boolean {
  if (!path || path.includes("..") || path.startsWith("/")) return false;
  return /^(photos|videos)\/[a-zA-Z0-9._-]+$/.test(path);
}

/**
 * Generates fresh short-lived signed read URLs for private bucket objects.
 * Never persists these expiring URLs to the database.
 */
export async function attachSignedReadUrls<
  T extends { storage_bucket?: string | null; storage_path?: string | null }
>(
  supabase: SupabaseClient,
  rows: T[],
  expiresInSeconds: number = SIGNED_URL_TTL_SECONDS
): Promise<(T & { signed_url: string | null })[]> {
  const paths = rows
    .filter(
      (r) =>
        (r.storage_bucket ?? MEDIA_BUCKET) === MEDIA_BUCKET &&
        typeof r.storage_path === "string" &&
        r.storage_path.length > 0
    )
    .map((r) => r.storage_path as string);

  const urlMap = new Map<string, string>();

  if (paths.length > 0) {
    const { data, error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .createSignedUrls(paths, expiresInSeconds);

    if (!error && Array.isArray(data)) {
      for (const entry of data) {
        if (entry.path && entry.signedUrl) {
          urlMap.set(entry.path, entry.signedUrl);
        }
      }
    }
  }

  return rows.map((row) => ({
    ...row,
    signed_url: row.storage_path ? urlMap.get(row.storage_path) ?? null : null,
  }));
}
