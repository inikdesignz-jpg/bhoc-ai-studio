import Link from "next/link";

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="border-b-4 border-gold bg-black text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-2">
        <Link href="/" aria-label="INIK AI Studio home">
          <img src="/logo-header.png" alt="INIK AI Studio" width={420} height={170} className="h-14 w-auto" />
        </Link>
        {right}
      </div>
    </header>
  );
}

export function Field({ label, name, type = "text", autoComplete, required = true, hint }: {
  label: string; name: string; type?: string; autoComplete?: string; required?: boolean; hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">{label}</label>
      <input
        id={name} name={name} type={type} autoComplete={autoComplete} required={required}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className="mt-1 w-full rounded-lg border border-field bg-card px-3 py-2.5 text-base"
      />
      {hint && <p id={`${name}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function Notice({ kind, children }: { kind: "error" | "info"; children: React.ReactNode }) {
  const style = kind === "error" ? "border-red-400/60 bg-red-950/60 text-red-100" : "border-gold/50 bg-gold/10 text-ink";
  return <p role={kind === "error" ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm ${style}`}>{children}</p>;
}

export const buttonClass =
  "inline-flex items-center justify-center rounded-lg bg-gold px-5 py-2.5 font-medium text-purple hover:bg-gold-dark";
