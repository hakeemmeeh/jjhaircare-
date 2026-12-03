
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function JournalFull() {
  return (
    <section className="relative bg-gradient-nude py-16 md:py-28">
      <div className="container mx-auto max-w-5xl px-6 md:px-12">
        <header className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">
            JJ Haircare Journal · Nairobi, Kenya
          </p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">
            Practical natural hair care guides
          </h1>
          <p className="text-lg leading-relaxed text-jj-charcoal/80 md:text-xl">
            Clear notes on hair oil, hydration and simple routines for natural,
            curly and coily hair. Each guide explains what a product can and
            cannot do, so you can choose steps that suit your routine.
          </p>
        </header>

        <article className="rounded-3xl border border-jj-gold/30 bg-white/70 p-6 md:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-jj-nude">
            Routine basics
          </p>
          <h2 className="mb-4 font-serif text-3xl text-jj-black md:text-4xl">
            <Link
              href="/journal/oil-and-moisture"
              className="underline decoration-jj-gold/50 underline-offset-4 hover:text-jj-olive"
            >
              Does Hair Oil Moisturise Hair?
            </Link>
          </h2>
          <p className="mb-6 max-w-3xl leading-relaxed text-jj-charcoal/75">
            Hair oil and hydration are different steps. This guide explains
            what oil can do, why it is not a substitute for water, and where a
            hair mist may fit between wash days.
          </p>
          <Link
            href="/journal/oil-and-moisture"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive"
          >
            Read the oil and moisture guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        <section
          aria-labelledby="journal-products-heading"
          className="mt-12 border-t border-jj-gold/20 pt-8"
        >
          <h2
            id="journal-products-heading"
            className="mb-4 font-serif text-2xl text-jj-black md:text-3xl"
          >
            Products mentioned in the guide
          </h2>
          <p className="mb-5 max-w-3xl leading-relaxed text-jj-charcoal/75">
            See the directions and ingredients for the two products discussed
            in the article.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/products/hair-mist"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive"
            >
              JJ Haircare Hair Mist
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products/herbal-hair-oil"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive"
            >
              JJ Haircare Herbal Hair Oil
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
