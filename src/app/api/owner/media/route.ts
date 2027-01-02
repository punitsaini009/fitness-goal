import { NextResponse } from "next/server";
import { getAuthorizedOwner } from "@/lib/auth/owner";
import {
  ALLOWED_GALLERY_CATEGORIES,
  isValidGalleryCategory,
} from "@/lib/mediaValidation";
import {
  attachSignedReadUrls,
  isValidStoragePath,
  MEDIA_BUCKET,
} from "@/lib/storage";

export const runtime = "nodejs";

export async function GET() {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await auth.supabase
    .from("gallery_media")
    .select(
      "id, title, description, category, media_type, storage_bucket, storage_path, format, bytes, width, height, duration, is_published, uploaded_by, created_at, updated_at"
    )
    .eq("uploaded_by", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch owner media:", error);
    return NextResponse.json(
      { error: "Failed to load media library." },
      { status: 500 }
    );
  }

  const withUrls = await attachSignedReadUrls(auth.supabase, data ?? []);

  return NextResponse.json(
    { media: withUrls },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const category = body.category;
  const mediaType =
    body.media_type === "image" || body.media_type === "video"
      ? body.media_type
      : null;
  const storagePath =
    typeof body.storage_path === "string" ? body.storage_path.trim() : "";
  const isPublished = Boolean(body.is_published);

  if (!title || title.length > 120) {
    return NextResponse.json(
      { error: "Title is required (max 120 characters)." },
      { status: 400 }
    );
  }
  if (description.length > 500) {
    return NextResponse.json(
      { error: "Description must be 500 characters or fewer." },
      { status: 400 }
    );
  }
  if (!isValidGalleryCategory(category)) {
    return NextResponse.json(
      {
        error: `Category must be one of: ${ALLOWED_GALLERY_CATEGORIES.join(", ")}.`,
      },
      { status: 400 }
    );
  }
  if (!mediaType) {
    return NextResponse.json(
      { error: "media_type must be 'image' or 'video'." },
      { status: 400 }
    );
  }
  if (!isValidStoragePath(storagePath)) {
    return NextResponse.json(
      { error: "Invalid Supabase Storage path." },
      { status: 400 }
    );
  }

  // Store ONLY the permanent (storage_bucket, storage_path) reference.
  // Never store expiring signed URLs in secure_url.
  const insertPayload = {
    title,
    description,
    category,
    media_type: mediaType,
    storage_bucket: MEDIA_BUCKET,
    storage_path: storagePath,
    secure_url: null,
    thumbnail_url: null,
    format: typeof body.format === "string" ? body.format.slice(0, 20) : null,
    bytes: typeof body.bytes === "number" ? Math.round(body.bytes) : null,
    width: typeof body.width === "number" ? Math.round(body.width) : null,
    height: typeof body.height === "number" ? Math.round(body.height) : null,
    duration: typeof body.duration === "number" ? body.duration : null,
    is_published: isPublished,
    uploaded_by: auth.user.id,
  };

  const { data, error } = await auth.supabase
    .from("gallery_media")
    .insert(insertPayload)
    .select(
      "id, title, description, category, media_type, storage_bucket, storage_path, format, bytes, width, height, duration, is_published, uploaded_by, created_at, updated_at"
    )
    .single();

  if (error || !data) {
    console.error("Failed to save media record:", error);
    return NextResponse.json(
      { error: "Could not save media metadata to Supabase." },
      { status: 500 }
    );
  }

  const [withUrl] = await attachSignedReadUrls(auth.supabase, [data]);

  return NextResponse.json(
    { media: withUrl },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}
