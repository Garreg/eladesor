import Link from "next/link";
import { Logo } from "@/components/logo";
import { nav } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-start sm:justify-between">
        <Link href="/" aria-label="Eladesor home" className="self-start rounded-full">
          <Logo />
        </Link>
        <nav className="flex flex-col gap-2 text-sm sm:items-end" aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/#approach" className="text-ink">
            Our approach
          </Link>
          <Link href="/privacy" className="text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="text-ink">
            Terms
          </Link>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 text-sm text-muted">© 2026 Eladesor</div>
    </footer>
  );
}
