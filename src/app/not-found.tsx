import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-elora-ivory flex flex-col items-center justify-center p-6 text-center text-elora-noir">
      <span className="font-serif text-6xl sm:text-7xl text-elora-champagne font-light">404</span>
      <h1 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider mt-2">
        Page Not Found
      </h1>
      <p className="mt-2 text-xs sm:text-sm text-elora-taupe max-w-md">
        The sanctuary page you are seeking does not exist or has been relocated.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-2.5 bg-elora-noir text-elora-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-elora-brown transition-colors"
      >
        Return to Atelier Home
      </Link>
    </div>
  );
}
