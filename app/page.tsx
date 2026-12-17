import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Divisions } from "@/components/divisions";
import { Ventures } from "@/components/ventures";
import { Wireframe } from "@/components/wireframe";
import { divisions } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="px-5 pb-0 pt-3 lg:pt-5">
        <div className="mx-auto grid max-w-6xl items-center gap-3 lg:grid-cols-2 lg:gap-10">
          <div className="min-w-0 self-center">
            <h1 className="hero-title">
              Turning opportunity into
              <br />
              <em>enterprise.</em>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-6 text-muted">
              Four divisions, each with a plain way to sustain itself. Work starts only when it
              would help someone.
            </p>
            <Link href="/#group" className="btn-primary mt-4">
              Explore the group
            </Link>
          </div>
          <Wireframe />
        </div>
      </section>

      <section id="group" className="section px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>The group</h2>
          <p className="lede mt-3 max-w-2xl text-muted">
            <em className="signature">One group.</em> Digital services is live. Property is a
            prototype. Commercial services and business intelligence are research. Each one has to
            help someone, and has to be able to support itself.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {divisions.map((division) => (
              <li key={division.id}>
                <Link
                  href={`/#${division.id}`}
                  className="flex min-h-14 items-center gap-3 rounded-2xl border border-line px-4 py-3"
                >
                  <span className="text-accent tabular-nums">{division.number}</span>
                  <span className="min-w-0">
                    <span className="block">{division.name}</span>
                    <span className="block text-sm text-muted">{division.status}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="divisions" className="section px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Divisions</h2>
          <p className="lede mt-3 max-w-2xl text-muted">
            Each row says what the division does, and how it pays for itself. Open a row for the detail.
          </p>
          <div className="mt-4 border-t border-line">
            <Divisions />
          </div>
        </div>
      </section>

      <section id="ventures" className="section bg-band px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Ventures</h2>
          <p className="lede mt-3 max-w-2xl text-muted">
            Separate sites, at different stages. Live sites open in a new tab.
          </p>
          <div className="mt-5">
            <Ventures />
          </div>
        </div>
      </section>

      <section id="approach" className="section px-5 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Our approach</h2>
          <p className="quote mt-3 max-w-3xl">
            Would it help <em className="signature">someone?</em>
          </p>
          <p className="mt-3 max-w-2xl text-muted">
            If it would, the next question is whether the work can support itself. Business
            intelligence, through OnlineNiches, answers that before build time or capital is spent.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            <li>
              <h3>Demand first</h3>
              <p className="mt-2 text-muted">Research the need before building anything.</p>
            </li>
            <li>
              <h3>AI and automation</h3>
              <p className="mt-2 text-muted">Use them for repetitive work.</p>
            </li>
            <li>
              <h3>Human review</h3>
              <p className="mt-2 text-muted">A person reviews what is published.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="contact" className="section px-5 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div>
            <h2>Contact</h2>
            <p className="lede mt-3 max-w-md text-muted">
              Send an enquiry to the group. Your name, email and message are used only to reply.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
