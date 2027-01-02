import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthorizedOwner } from "@/lib/auth/owner";
import { attachSignedReadUrls } from "@/lib/storage";
import type { OwnerMediaRecord } from "@/types";
import { OwnerDashboard } from "@/components/owner/OwnerDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  robots: { index: false, follow: false },
};

export default async function OwnerDashboardPage() {
  const auth = await getAuthorizedOwner();
  if (!auth) {
    redirect("/owner-login");
  }

  const { data } = await auth.supabase
    .from("gallery_media")
    .select(
      "id, title, description, category, media_type, storage_bucket, storage_path, format, bytes, width, height, duration, is_published, uploaded_by, created_at, updated_at"
    )
    .eq("uploaded_by", auth.user.id)
    .order("created_at", { ascending: false });

  const mediaWithUrls = await attachSignedReadUrls(auth.supabase, data ?? []);

  return (
    <OwnerDashboard
      ownerEmail={auth.user.email ?? ""}
      initialMedia={mediaWithUrls as OwnerMediaRecord[]}
    />
  );
}
