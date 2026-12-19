import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "./config";

// Keeps the sign-in fresh and sends signed-out visitors away from private pages.
export async function updateSession(request: NextRequest) {
  const config = getSupabaseConfig();
  const isPrivate = request.nextUrl.pathname.startsWith("/dashboard");

  if (!config) {
    // Not set up yet: public pages still load, private pages stay closed.
    return isPrivate ? redirectTo(request, "/login") : NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getClaims checks the sign-in token's signature; getSession would not.
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims && isPrivate) return redirectTo(request, "/login");
  return response;
}

function redirectTo(request: NextRequest, path: string) {
  const url = request.nextUrl.clone();
  url.pathname = path;
  url.search = "";
  return NextResponse.redirect(url);
}
