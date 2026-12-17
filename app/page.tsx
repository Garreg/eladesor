import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Divisions } from "@/components/divisions";
import { Ventures } from "@/components/ventures";
import { Wireframe } from "@/components/wireframe";
import { divisions } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="px-5 pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="hero-title">
            Turning opportunity into
            <br />
            <em>enterprise.</em>
          </h1>
          <div className="mt-6 grid items-start gap-8 lg:mt-10 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-md text-base leading-7 text-muted sm:text-lg">
                Four divisions, built around one test: would it help someone?
              </p>
              <Link href="/#group" className="btn-primary mt-5">
                Explore the group
              </Link>
            </div>
            <Wireframe />
          </div>
        </div>
      </section>

      <section id="group" className="section px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>The group</h2>
          <p className="lede mt-4 max-w-2xl text-muted">
            Eladesor puts digital services, property services, commercial services and business
            intelligence under one name. Work starts only when it would help someone.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {divisions.map((division) => (
              <li key={division.id}>
                <Link
                  href={`/#${division.id}`}
                  className="flex min-h-14 items-center gap-3 rounded-2xl border border-line px-4 py-3"
                >
                  <span className="text-accent tabular-nums">{division.number}</span>
                  <span>{division.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="divisions" className="section px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Divisions</h2>
          <p className="lede mt-4 max-w-2xl text-muted">Open a row to read what that division does.</p>
          <div className="mt-6 border-t border-line">
            <Divisions />
          </div>
        </div>
      </section>

      <section id="ventures" className="section px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Ventures</h2>
          <p className="lede mt-4 max-w-2xl text-muted">
            Separate sites, at different stages. Live sites open in a new tab.
          </p>
          <div className="mt-8">
            <Ventures />
          </div>
        </div>
      </section>

      <section id="approach" className="section px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Our approach</h2>
          <p className="quote mt-5 max-w-3xl">Would it help someone?</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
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
              <p className="mt-2 text-muted">A person reviews the work before it goes out.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="contact" className="section px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2>Contact</h2>
          <p className="lede mt-4 max-w-2xl text-muted">
            Send an enquiry to the group. Your name, email and message are used only to reply.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
