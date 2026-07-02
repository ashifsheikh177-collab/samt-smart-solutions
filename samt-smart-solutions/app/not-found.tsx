import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-sm font-semibold tracking-widest uppercase text-brand-blue">404</p>
      <h1 className="mt-4 font-heading text-3xl font-semibold text-brand-navy">
        Page not found
      </h1>
      <p className="mt-2 text-text-secondary">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
