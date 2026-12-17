import Link from "next/link";

export default function NotFound() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <h1>This page is not on the site.</h1>
      <p className="mt-4 text-muted">The address does not match a page of Eladesor.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to the home page
      </Link>
    </article>
  );
}
