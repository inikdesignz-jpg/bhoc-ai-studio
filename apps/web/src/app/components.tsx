import Link from "next/link";

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">BHOC AI Studio</Link>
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
        className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-base"
      />
      {hint && <p id={`${name}-hint`} className="mt-1 text-sm text-charcoal/70">{hint}</p>}
    </div>
  );
}

export function Notice({ kind, children }: { kind: "error" | "info"; children: React.ReactNode }) {
  const style = kind === "error" ? "border-red-300 bg-red-50 text-red-900" : "border-blue/30 bg-blue/5 text-navy";
  return <p role={kind === "error" ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm ${style}`}>{children}</p>;
}

export const buttonClass =
  "inline-flex items-center justify-center rounded-lg bg-blue px-5 py-2.5 font-medium text-white hover:bg-blue-dark";
