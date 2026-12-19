import { NextResponse } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

// Public status check. Reveals only whether the app can reach Supabase.
export async function GET() {
  const config = getSupabaseConfig();
  let supabase: "not_configured" | "ok" | "unreachable" = "not_configured";
  if (config) {
    try {
      const res = await fetch(`${config.url}/auth/v1/health`, {
        headers: { apikey: config.key },
        signal: AbortSignal.timeout(4000),
      });
      supabase = res.ok ? "ok" : "unreachable";
    } catch {
      supabase = "unreachable";
    }
  }
  return NextResponse.json({ app: "ok", supabase }, { headers: { "Cache-Control": "no-store" } });
}
