import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isDashboard = pathname.startsWith("/owner-dashboard");
  const isLogin = pathname.startsWith("/owner-login");
  const isOwnerApi = pathname.startsWith("/api/owner");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const applyNoStoreHeaders = (res: NextResponse) => {
    res.headers.set("Cache-Control", "no-store, max-age=0");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  };

  if (isDashboard || isLogin || isOwnerApi) {
    applyNoStoreHeaders(response);
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    if (isOwnerApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (isDashboard) {
      return NextResponse.redirect(new URL("/owner-login", request.url));
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({
          request: { headers: request.headers },
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
        if (isDashboard || isLogin || isOwnerApi) {
          applyNoStoreHeaders(response);
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const expectedUserId = process.env.OWNER_USER_ID?.trim();
  const expectedOwnerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const hasOwnerConfig = Boolean(expectedUserId || expectedOwnerEmail);
  const matchesUserId = !expectedUserId || user?.id === expectedUserId;
  const matchesEmail =
    !expectedOwnerEmail ||
    Boolean(user?.email && user.email.trim().toLowerCase() === expectedOwnerEmail);

  const isAuthorized = Boolean(
    user && hasOwnerConfig && matchesUserId && matchesEmail
  );

  if (isOwnerApi && !isAuthorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (isDashboard && !isAuthorized) {
    return NextResponse.redirect(new URL("/owner-login", request.url));
  }

  if (isLogin && isAuthorized) {
    return NextResponse.redirect(new URL("/owner-dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/owner-dashboard/:path*", "/owner-login", "/api/owner/:path*"],
};
