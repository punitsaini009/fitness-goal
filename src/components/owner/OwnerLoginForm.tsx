"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { createClient, isSupabaseClientConfigured } from "@/lib/supabase/client";
import styles from "./OwnerLoginForm.module.css";

interface OwnerLoginFormProps {
  configured: boolean;
}

export function OwnerLoginForm({ configured }: OwnerLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!configured || !isSupabaseClientConfigured()) {
      setError(
        "Supabase environment variables are not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError("Invalid owner email or password.");
        return;
      }

      // Verify ownership strictly on the server before entering dashboard
      const verifyRes = await fetch("/api/owner/media", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });

      if (verifyRes.status === 401) {
        await supabase.auth.signOut();
        setError("This account is not authorised for the GOAL FITNESS dashboard.");
        return;
      }

      router.replace("/owner-dashboard");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.wrapper} aria-label="Owner Login">
      <div className={styles.card}>
        <div className={styles.badge}>
          <Lock size={14} aria-hidden="true" />
          <span>Private Access</span>
        </div>

        <h1 className={styles.title}>Owner Login</h1>
        <p className={styles.subtitle}>
          Sign in with the authorised GOAL FITNESS owner account to manage
          gallery photos and videos.
        </p>

        {!configured && (
          <div className={styles.errorBox} role="alert" style={{ marginBottom: "1.1rem" }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              Setup required: add Supabase environment variables in your{" "}
              <code>.env.local</code> or Vercel Environment Variables before
              signing in.
            </span>
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="owner-email" className={styles.label}>
              Owner Email
            </label>
            <input
              id="owner-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={styles.input}
              disabled={loading}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="owner-password" className={styles.label}>
              Password
            </label>
            <input
              id="owner-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={styles.input}
              disabled={loading}
            />
          </div>

          {error && (
            <div className={styles.errorBox} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={18} className="spin" aria-hidden="true" />
                Signing In...
              </>
            ) : (
              "Sign In to Dashboard"
            )}
          </button>
        </form>

        <p className={styles.notice}>
          Public registration is disabled. Only the authorised business owner
          can access this area.
        </p>
      </div>
    </section>
  );
}
