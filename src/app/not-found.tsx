import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site py-20 text-center lg:py-28">
      <p className="font-display text-[7rem] leading-none font-black text-brand sm:text-[10rem]">404</p>
      <h1 className="headline mt-4 text-3xl">We couldn&apos;t find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        The story may have moved, or the link may be wrong. Try searching, or head back to the latest news.
      </p>
      <form action="/search" role="search" aria-label="Search for a story" className="mx-auto mt-8 flex max-w-md gap-2">
        <label htmlFor="nf-search" className="sr-only">
          Search
        </label>
        <input id="nf-search" name="q" type="search" placeholder="Search stories…" className="field" />
        <button type="submit" className="btn btn-dark">
          Search
        </button>
      </form>
      <Link href="/" className="btn btn-primary mt-6">
        Go to the homepage
      </Link>
    </section>
  );
}
