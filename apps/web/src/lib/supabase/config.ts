// Reads the two Supabase settings when the server runs (not when it is built),
// so they are set once in Cloudflare's "Variables and secrets" and never live in the code.
export function getSupabaseConfig(): { url: string; key: string } | null {
  const env = process.env;
  const url = env["SUPABASE_URL"];
  const key = env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;
  return { url, key };
}
