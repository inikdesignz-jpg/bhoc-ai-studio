"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

function text(form: FormData, name: string) {
  const v = form.get(name);
  return typeof v === "string" ? v.trim() : "";
}

export async function signIn(form: FormData) {
  if (!getSupabaseConfig()) redirect("/login?error=config");
  const email = text(form, "email");
  const password = typeof form.get("password") === "string" ? (form.get("password") as string) : "";
  if (!email || !password) redirect("/login?error=missing");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(`/login?error=${error.status === 429 ? "rate" : "invalid"}`);
  redirect("/dashboard");
}

export async function signUp(form: FormData) {
  if (!getSupabaseConfig()) redirect("/register?error=config");
  const email = text(form, "email");
  const displayName = text(form, "name").slice(0, 100);
  const password = typeof form.get("password") === "string" ? (form.get("password") as string) : "";
  if (!email || !password) redirect("/register?error=missing");
  if (password.length < 8) redirect("/register?error=weak");

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const origin = h.get("origin") ?? `https://${host}`;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/auth/callback`, data: displayName ? { display_name: displayName } : undefined },
  });
  if (error) {
    const code = error.code === "weak_password" ? "weak" : error.status === 429 ? "rate" : "failed";
    redirect(`/register?error=${code}`);
  }
  // With email confirmation on there is no session yet; ask them to check their inbox.
  if (!data.session) redirect("/register?sent=1");
  redirect("/dashboard");
}

export async function signOut() {
  if (getSupabaseConfig()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
