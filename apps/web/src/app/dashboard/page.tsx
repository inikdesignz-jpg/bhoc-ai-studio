import { redirect } from "next/navigation";
import { Header, Notice } from "../components";
import { signOut } from "../auth/actions";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Both reads go through the database's row-level security: you only ever get your own rows.
  const { data: profile } = await supabase.from("profiles").select("created_at").eq("id", user.id).maybeSingle();
  const { data: projects, error: projectsError } = await supabase
    .from("projects").select("id,title,created_at").order("created_at", { ascending: false });

  const name = (user.user_metadata?.display_name as string | undefined) || user.email;

  return (
    <>
      <Header right={
        <form action={signOut}>
          <button type="submit" className="rounded-lg border border-white/40 px-4 py-2 text-sm hover:bg-white/10">Sign out</button>
        </form>
      } />
      <main className="mx-auto max-w-5xl space-y-8 px-5 py-10">
        <h1 className="text-2xl font-semibold text-purple">Welcome, {name}</h1>

        <section aria-labelledby="account" className="rounded-xl border border-line bg-white p-6">
          <h2 id="account" className="text-lg font-semibold text-purple">Account</h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[10rem_1fr]">
            <dt className="text-charcoal/70">Email</dt><dd>{user.email}</dd>
            <dt className="text-charcoal/70">Member since</dt>
            <dd>{profile ? new Date(profile.created_at).toLocaleDateString("en-US", { dateStyle: "long" }) : "Account record not found"}</dd>
          </dl>
          {!profile && <div className="mt-3"><Notice kind="error">Your account record is missing. Please contact support.</Notice></div>}
        </section>

        <section aria-labelledby="projects" className="rounded-xl border border-line bg-white p-6">
          <h2 id="projects" className="text-lg font-semibold text-purple">Projects</h2>
          {projectsError ? (
            <div className="mt-3"><Notice kind="error">We could not load your projects. Please refresh the page.</Notice></div>
          ) : projects && projects.length > 0 ? (
            <ul className="mt-3 divide-y divide-line">
              {projects.map((p) => <li key={p.id} className="py-2">{p.title}</li>)}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-charcoal/80">No projects yet. Importing videos will arrive in the next phase.</p>
          )}
        </section>
      </main>
    </>
  );
}
