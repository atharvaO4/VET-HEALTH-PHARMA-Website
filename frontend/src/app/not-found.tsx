import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[85svh] flex-col items-center justify-center bg-background px-6 py-24 text-center text-foreground"
    >
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--color-deep-olive)]">
        Error 404
      </p>
      <h1 className="mt-4 font-serif text-[clamp(4.5rem,14vw,10rem)] leading-[0.88] tracking-[-0.04em]">
        Page not found
      </h1>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--color-ink-muted)]">
        The page you are looking for may have moved or is not published yet. Explore our main pages or return to the homepage.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-dark-green)] px-6 py-3.5 text-sm font-semibold text-[var(--color-bg)] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft aria-hidden="true" size={16} /> Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-forest-divider)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-dark-green)] transition-transform hover:-translate-y-0.5"
        >
          Explore Products <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </main>
  );
}
