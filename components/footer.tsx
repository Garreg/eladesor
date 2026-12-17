import Link from "next/link";
import { Logo } from "@/components/logo";

const links = [
  { href: "/#group", label: "The group" },
  { href: "/#divisions", label: "Divisions" },
  { href: "/#ventures", label: "Ventures" },
  { href: "/#approach", label: "Our approach" },
  { href: "/#contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex min-h-[84px] w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" aria-label="Eladesor home" className="shrink-0 rounded-full">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-meta lg:ml-auto">
          <span>© 2026 Eladesor</span>
          <a href="#top">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
