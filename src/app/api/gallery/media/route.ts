import { NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import { attachSignedReadUrls } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public read-only gallery endpoint.
 * Fetches ONLY published rows (is_published = true) from gallery_media and
 * generates fresh short-lived signed read URLs from the private
 * "goal-fitness-media" bucket using the anon/publishable key.
 */
export async function GET() {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ media: [] });
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("gallery_media")
      .select(
        "id, title, description, category, media_type, storage_bucket, storage_path, created_at"
      )
      .eq("is_published", true)
      .not("storage_path", "is", null)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Public gallery fetch error:", error);
      return NextResponse.json(
        { error: "Could not load gallery media.", media: [] },
        { status: 500 }
      );
    }

    const withUrls = await attachSignedReadUrls(supabase, data ?? []);
    const readyMedia = withUrls
      .filter((item) => Boolean(item.signed_url))
      .map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        media_type: item.media_type,
        signed_url: item.signed_url as string,
        created_at: item.created_at,
      }));

    return NextResponse.json(
      { media: readyMedia },
      {
        headers: {
          "Cache-Control": "public, max-age=60, stale-while-revalidate=60",
        },
      }
    );
  } catch (err) {
    console.error("Unexpected public gallery error:", err);
    return NextResponse.json({ media: [] }, { status: 500 });
  }
}
