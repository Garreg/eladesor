import type { Metadata } from "next";
import Link from "next/link";
import { site, withBrandTitle } from "@/lib/site";

const title = "Privacy policy";
const description =
  "How Eladesor handles enquiries sent through eladesor.co.uk, and what this site does not collect.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: withBrandTitle(title),
    description,
    url: `${site.url}/privacy`,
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

export default function PrivacyPage() {
  return (
    <article className="prose mx-auto max-w-3xl px-5 py-14">
      <h1>Privacy policy</h1>
      <p className="mt-3 text-sm text-muted">17 December 2026</p>
      <section className="mt-6">
        <h2>Who this covers</h2>
        <p className="mt-3 text-muted">
          Eladesor publishes this website at eladesor.co.uk. This notice covers the group site
          only. Venture sites linked from the home page are separate and have their own notices.
        </p>
        <p className="mt-3 text-muted">
          This page does not state a company registration number, a VAT number or a postal
          address, because those details are not published here.
        </p>
      </section>
      <section className="mt-6">
        <h2>What the site collects</h2>
        <p className="mt-3 text-muted">
          The enquiry form asks for your name, email address, organisation if you choose to give
          it, and your message. The form also includes a hidden field that people leave blank,
          used to filter automated submissions.
        </p>
        <p className="mt-3 text-muted">
          Your browser stores the colour theme you choose in local storage on your device. That
          choice stays on your device. The site does not use advertising or analytics cookies.
        </p>
      </section>
      <section className="mt-6">
        <h2>How an enquiry is used</h2>
        <p className="mt-3 text-muted">
          An enquiry is used to read your message and reply. It is not added to a marketing list.
          When email delivery is switched on, the message is emailed to the group through an email
          delivery provider. When delivery is not switched on, the enquiry is not sent, and this
          website does not store it.
        </p>
        <p className="mt-3 text-muted">
          Correspondence is kept for as long as needed to handle the enquiry and any follow-up.
        </p>
      </section>
      <section className="mt-6">
        <h2>Sharing</h2>
        <p className="mt-3 text-muted">
          Personal information is not sold. The email provider processes a message so it can be
          delivered. Information may also be disclosed if the law requires it.
        </p>
      </section>
      <section className="mt-6">
        <h2>Your rights</h2>
        <p className="mt-3 text-muted">
          If you are in the UK, you can ask for a copy of your information, a correction or
          deletion, and you can object to how it is used. Use the{" "}
          <Link href="/#contact">enquiry form</Link>. You can also complain to the Information
          Commissioner&apos;s Office at{" "}
          <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
            ico.org.uk
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </section>
      <section className="mt-6">
        <h2>Children</h2>
        <p className="mt-3 text-muted">This site is not aimed at children.</p>
      </section>
      <section className="mt-6">
        <h2>Changes</h2>
        <p className="mt-3 text-muted">This page will be updated if the notice changes.</p>
      </section>
    </article>
  );
}
