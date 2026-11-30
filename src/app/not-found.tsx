import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="case-main">
      <div className="section-shell py-24">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight">Page not found</h1>
        <p className="mt-4" style={{ color: "var(--muted)" }}>
          The page you requested does not exist or has moved.
        </p>
        <Link className="button secondary mt-8" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
