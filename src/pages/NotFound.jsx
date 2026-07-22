import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm text-cyan">404</p>
      <h1 className="text-3xl font-semibold text-ink-hi sm:text-4xl">Page not found</h1>
      <p className="max-w-md text-ink-mid">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </section>
  );
}
