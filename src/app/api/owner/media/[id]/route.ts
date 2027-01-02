import { NextResponse } from "next/server";
import { getAuthorizedOwner } from "@/lib/auth/owner";
import { isValidGalleryCategory } from "@/lib/mediaValidation";
import { attachSignedReadUrls, MEDIA_BUCKET } from "@/lib/storage";

export const runtime = "nodejs";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: "Invalid media ID." }, { status: 400 });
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

  const updates: Record<string, unknown> = {};

  if (typeof body.is_published === "boolean") {
    updates.is_published = body.is_published;
  }
  if (typeof body.title === "string") {
    const trimmed = body.title.trim();
    if (!trimmed || trimmed.length > 120) {
      return NextResponse.json(
        { error: "Title must be between 1 and 120 characters." },
        { status: 400 }
      );
    }
    updates.title = trimmed;
  }
  if (typeof body.description === "string") {
    const trimmed = body.description.trim();
    if (trimmed.length > 500) {
      return NextResponse.json(
        { error: "Description must be 500 characters or fewer." },
        { status: 400 }
      );
    }
    updates.description = trimmed;
  }
  if (body.category !== undefined) {
    if (!isValidGalleryCategory(body.category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }
    updates.category = body.category;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields to update." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from("gallery_media")
    .update(updates)
    .eq("id", id)
    .eq("uploaded_by", auth.user.id)
    .select(
      "id, title, description, category, media_type, storage_bucket, storage_path, format, bytes, width, height, duration, is_published, uploaded_by, created_at, updated_at"
    )
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Media item not found or update failed." },
      { status: 404 }
    );
  }

  const [withUrl] = await attachSignedReadUrls(auth.supabase, [data]);

  return NextResponse.json(
    { media: withUrl },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_REGEX.test(id)) {
    return NextResponse.json({ error: "Invalid media ID." }, { status: 400 });
  }

  const { data: existing, error: findError } = await auth.supabase
    .from("gallery_media")
    .select("id, storage_bucket, storage_path")
    .eq("id", id)
    .eq("uploaded_by", auth.user.id)
    .single();

  if (findError || !existing) {
    return NextResponse.json(
      { error: "Media item not found." },
      { status: 404 }
    );
  }

  if (existing.storage_path) {
    const bucket = existing.storage_bucket || MEDIA_BUCKET;
    const { error: storageError } = await auth.supabase.storage
      .from(bucket)
      .remove([existing.storage_path]);

    if (storageError) {
      console.error("Supabase Storage delete failed:", storageError);
      return NextResponse.json(
        { error: "Could not delete media file from Supabase Storage." },
        { status: 502 }
      );
    }
  }

  const { error: deleteError } = await auth.supabase
    .from("gallery_media")
    .delete()
    .eq("id", id)
    .eq("uploaded_by", auth.user.id);

  if (deleteError) {
    console.error("Supabase DB deletion failed:", deleteError);
    return NextResponse.json(
      { error: "Failed to remove media record from database." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { deleted: true, id },
    { headers: { "Cache-Control": "no-store" } }
  );
}
