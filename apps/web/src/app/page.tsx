import Link from "next/link";
import { Header, buttonClass } from "./components";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <div>
          <img src="/logo.png" alt="INIK AI Studio" width={960} height={389} className="mx-auto w-full max-w-xl" />
        </div>
        <p className="mt-10 text-sm font-medium uppercase tracking-widest text-gold">Create. Edit. Share. Inspire.</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Professional video production for every ministry and content creator.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          INIK AI Studio is being built to turn long videos, like a full service, into short vertical clips with captions in
          English, French and Haitian Creole. It will be free to use and open to all churches and creators.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className={buttonClass}>Create an account</Link>
          <Link href="/login" className="inline-flex items-center rounded-lg border border-gold/70 px-5 py-2.5 font-medium text-ink hover:bg-card">Sign in</Link>
        </div>
        <p className="mt-10 max-w-2xl rounded-lg border border-line bg-card px-4 py-3 text-sm text-muted">
          Early development: you can create an account and sign in today. Video tools are not available yet.
        </p>
      </main>
    </>
  );
}
