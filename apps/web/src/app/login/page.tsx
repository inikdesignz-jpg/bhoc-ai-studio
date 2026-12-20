import Link from "next/link";
import { Header, Field, Notice, buttonClass } from "../components";
import { signIn } from "../auth/actions";
import { authMessages } from "@/lib/messages";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const message = error ? authMessages[error] ?? authMessages.failed : null;
  return (
    <>
      <Header />
      <main className="mx-auto max-w-md px-5 py-12">
        <h1 className="text-2xl font-semibold text-purple">Sign in</h1>
        <form action={signIn} className="mt-6 space-y-4 rounded-xl border border-line bg-white p-6">
          {message && <Notice kind="error">{message}</Notice>}
          <Field label="Email" name="email" type="email" autoComplete="email" />
          <Field label="Password" name="password" type="password" autoComplete="current-password" />
          <button type="submit" className={`${buttonClass} w-full`}>Sign in</button>
        </form>
        <p className="mt-4 text-sm">New here? <Link href="/register" className="font-medium text-link underline">Create an account</Link></p>
      </main>
    </>
  );
}
