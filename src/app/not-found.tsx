import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="case-main" aria-label="404 — Page not found">
      <div className="section-shell py-24 not-found-shell">
        <div className="not-found" aria-live="polite" aria-atomic="true">
          <p className="eyebrow not-found-code" aria-label="Error 404">
            404
          </p>
          <h1 className="mt-6 text-6xl font-medium tracking-tight" id="not-found-heading">
            Page not found
          </h1>
          <p
            id="not-found-description"
            className="mt-4 text-lg leading-relaxed not-found-description"
          >
            The page you requested does not exist or has moved.
          </p>
          <div className="not-found-actions mt-10" role="group" aria-label="Next steps">
            <Link className="button primary" href="/">
              Explore my work
            </Link>
            <Link className="button secondary" href="/cv/">
              Read my CV
            </Link>
          </div>
          <p className="mt-8 not-found-contact">
            Stuck?{" "}
            <Link
              href="/#contact"
              className="not-found-link"
              aria-label="Open the contact section"
            >
              Get in touch
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
