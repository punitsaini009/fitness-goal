import { NextResponse } from "next/server";
import { getAuthorizedOwner } from "@/lib/auth/owner";
import { validateMediaFile } from "@/lib/mediaValidation";
import { buildStoragePath, MEDIA_BUCKET } from "@/lib/storage";

export const runtime = "nodejs";

/**
 * Generates a short-lived signed Supabase Storage upload URL inside the
 * private "goal-fitness-media" bucket using the authenticated owner's session.
 * Never uses or exposes a service-role key.
 */
export async function POST(request: Request) {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: {
    mediaType?: unknown;
    mimeType?: unknown;
    fileSize?: unknown;
    fileName?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const mediaType =
    body.mediaType === "image" || body.mediaType === "video"
      ? body.mediaType
      : null;

  if (!mediaType) {
    return NextResponse.json(
      { error: "mediaType must be 'image' or 'video'." },
      { status: 400 }
    );
  }

  const mimeType = typeof body.mimeType === "string" ? body.mimeType : "";
  const fileName = typeof body.fileName === "string" ? body.fileName : "";
  const fileSize =
    typeof body.fileSize === "number" ? body.fileSize : Number(body.fileSize);

  const validationError = validateMediaFile(
    mediaType,
    mimeType,
    fileSize,
    fileName || undefined
  );
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const storagePath = buildStoragePath(mediaType, fileName || `upload.${mediaType === "video" ? "mp4" : "jpg"}`);

  const { data, error } = await auth.supabase.storage
    .from(MEDIA_BUCKET)
    .createSignedUploadUrl(storagePath);

  if (error || !data) {
    console.error("Failed to create Supabase signed upload URL:", error);
    return NextResponse.json(
      { error: "Could not initialize secure upload. Check Storage bucket policies." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      bucket: MEDIA_BUCKET,
      path: data.path,
      token: data.token,
      signedUrl: data.signedUrl,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
