import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthorizedOwner } from "@/lib/auth/owner";
import { isSupabaseServerConfigured } from "@/lib/supabase/server";
import { OwnerLoginForm } from "@/components/owner/OwnerLoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Login",
  robots: { index: false, follow: false },
};

export default async function OwnerLoginPage() {
  const configured = isSupabaseServerConfigured();

  if (configured) {
    const auth = await getAuthorizedOwner();
    if (auth) {
      redirect("/owner-dashboard");
    }
  }

  return <OwnerLoginForm configured={configured} />;
}
