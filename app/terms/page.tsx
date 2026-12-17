import type { Metadata } from "next";
import Link from "next/link";
import { site, withBrandTitle } from "@/lib/site";

const title = "Terms of use";
const description = "Terms for using the Eladesor website at eladesor.co.uk.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: withBrandTitle(title),
    description,
    url: `${site.url}/terms`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Eladesor. Turning opportunity into enterprise.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: withBrandTitle(title),
    description,
  },
};

export default function TermsPage() {
  return (
    <article className="prose mx-auto max-w-3xl px-5 py-14">
      <h1>Terms of use</h1>
      <p className="mt-3 text-sm text-muted">17 December 2026</p>
      <section className="mt-6">
        <h2>This site</h2>
        <p className="mt-3 text-muted">
          These terms cover eladesor.co.uk. The site describes the Eladesor group. It is general
          information, not advice to rely on for a decision.
        </p>
        <p className="mt-3 text-muted">
          This page does not state a company registration number, a VAT number or a postal
          address, because those details are not published here.
        </p>
      </section>
      <section className="mt-6">
        <h2>Other websites</h2>
        <p className="mt-3 text-muted">
          Links to other websites leave eladesor.co.uk. Those sites are responsible for their own
          content and terms. Rediscover Travel and Waste Business Hub do not have public sites
          yet.
        </p>
      </section>
      <section className="mt-6">
        <h2>The enquiry form</h2>
        <p className="mt-3 text-muted">
          Do not send unlawful, misleading or abusive messages, and do not try to disrupt the
          form. See the <Link href="/privacy">privacy policy</Link> for how an enquiry is handled.
        </p>
      </section>
      <section className="mt-6">
        <h2>Availability and liability</h2>
        <p className="mt-3 text-muted">
          Pages may be changed, suspended or removed. The site is not promised to be always
          available or free of errors. Nothing here limits liability that the law does not allow to
          be limited. Subject to that, Eladesor is not liable for loss arising from use of this
          site or from sites it links to.
        </p>
      </section>
      <section className="mt-6">
        <h2>Law</h2>
        <p className="mt-3 text-muted">
          These terms are governed by the laws of England and Wales. The courts of England and
          Wales can hear disputes about them.
        </p>
      </section>
      <section className="mt-6">
        <h2>Contact</h2>
        <p className="mt-3 text-muted">
          Use the <Link href="/#contact">enquiry form</Link>.
        </p>
      </section>
    </article>
  );
}
