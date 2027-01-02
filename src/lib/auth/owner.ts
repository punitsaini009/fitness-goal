import type { User } from "@supabase/supabase-js";
import {
  createServerSupabaseClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export interface OwnerAuthResult {
  user: User;
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>;
}

/**
 * Checks whether a verified Supabase User matches the configured single owner.
 * Supports OWNER_USER_ID (primary UUID check) and/or OWNER_EMAIL.
 * If BOTH are set, both must match. If NEITHER is set, fails closed (false).
 */
export function isAuthorizedOwnerUser(user: User | null | undefined): boolean {
  if (!user) return false;

  const expectedUserId = process.env.OWNER_USER_ID?.trim();
  const expectedEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();

  if (!expectedUserId && !expectedEmail) {
    console.warn("[owner-auth] denied: neither OWNER_USER_ID nor OWNER_EMAIL is set");
    return false;
  }

  if (expectedUserId && user.id !== expectedUserId) {
    console.warn("[owner-auth] denied: user UUID does not match OWNER_USER_ID");
    return false;
  }

  if (expectedEmail) {
    if (!user.email || user.email.trim().toLowerCase() !== expectedEmail) {
      console.warn("[owner-auth] denied: user email does not match OWNER_EMAIL");
      return false;
    }
  }

  return true;
}

/**
 * Verifies BOTH:
 * 1. A cryptographically valid Supabase Auth session via getUser()
 * 2. Exact match against server-only OWNER_USER_ID (and/or OWNER_EMAIL)
 *
 * Fails closed (returns null) if env vars are missing or do not match.
 * Never logs tokens, passwords, or secret values.
 */
export async function getAuthorizedOwner(): Promise<OwnerAuthResult | null> {
  if (!isSupabaseServerConfigured()) {
    console.warn("[owner-auth] denied: Supabase server env vars missing");
    return null;
  }

  const expectedUserId = process.env.OWNER_USER_ID?.trim();
  const expectedEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  if (!expectedUserId && !expectedEmail) {
    console.warn("[owner-auth] denied: OWNER_USER_ID and OWNER_EMAIL are empty");
    return null;
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.warn("[owner-auth] getUser error:", error.message);
    return null;
  }

  if (!user) {
    console.warn("[owner-auth] denied: no authenticated Supabase user in cookies");
    return null;
  }

  if (!isAuthorizedOwnerUser(user)) {
    return null;
  }

  return { user, supabase };
}
