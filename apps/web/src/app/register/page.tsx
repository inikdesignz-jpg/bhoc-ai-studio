import Link from "next/link";
import { Header, Field, Notice, buttonClass } from "../components";
import { signUp } from "../auth/actions";
import { authMessages } from "@/lib/messages";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; sent?: string }> }) {
  const { error, sent } = await searchParams;
  const message = error ? authMessages[error] ?? authMessages.failed : null;
  return (
    <>
      <Header />
      <main className="mx-auto max-w-md px-5 py-12">
        <h1 className="text-2xl font-semibold text-purple">Create your account</h1>
        {sent ? (
          <div className="mt-6 space-y-3">
            <Notice kind="info">Check your email for a confirmation link. After you confirm, you can sign in.</Notice>
            <p className="text-sm">Already confirmed? <Link href="/login" className="font-medium text-link underline">Sign in</Link></p>
          </div>
        ) : (
          <>
            <form action={signUp} className="mt-6 space-y-4 rounded-xl border border-line bg-white p-6">
              {message && <Notice kind="error">{message}</Notice>}
              <Field label="Name or ministry (optional)" name="name" autoComplete="name" required={false} />
              <Field label="Email" name="email" type="email" autoComplete="email" />
              <Field label="Password" name="password" type="password" autoComplete="new-password" hint="At least 8 characters." />
              <button type="submit" className={`${buttonClass} w-full`}>Create account</button>
            </form>
            <p className="mt-4 text-sm">Already have an account? <Link href="/login" className="font-medium text-link underline">Sign in</Link></p>
          </>
        )}
      </main>
    </>
  );
}
