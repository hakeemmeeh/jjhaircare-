import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    href: "/journal/how-to-moisturize-natural-hair",
    category: "Natural hair",
    title: "How to Moisturize Natural Hair: A Practical Guide",
    excerpt: "Simple ways to hydrate natural hair, build a gentle routine and recognise when hair may feel dry.",
    image: "/images/complete-natural-collection.png",
  },
  {
    href: "/journal/hair-porosity",
    category: "Hair type",
    title: "Hair Porosity: How to Tell What Your Hair Needs",
    excerpt: "Learn how hair takes in and holds water, what low, medium and high porosity mean, and how to choose a simple routine.",
    image: "/images/about-banner-v3.jpg",
  },
  {
    href: "/journal/natural-haircare-kenya",
    category: "Natural hair",
    title: "Natural Haircare in Kenya: What to Look For",
    excerpt: "A practical look at moisture, plant-based ingredients and simple routines for natural hair.",
    image: "/images/herbal-hair-oil-marble.png",
  },
  {
    href: "/journal/herbal-haircare-nairobi",
    category: "Ingredients",
    title: "Herbal Haircare in Nairobi: A Simple Ingredient Guide",
    excerpt: "Meet hibiscus, moringa, qasil and the oils used across the JJ Haircare range.",
    image: "/images/hibiscus-hair-butter-glow.png",
  },
];

export default function JournalFull() {
  return (
    <section className="relative bg-gradient-nude py-16 md:py-28">
      <div className="container mx-auto max-w-5xl px-6 md:px-12">
        <header className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">
            The Blog · JJ Haircare
          </p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">
            The JJ Haircare Journal
          </h1>
          <p className="text-lg leading-relaxed text-jj-charcoal/80 md:text-xl">
            Straightforward articles about natural hair, everyday routines and herbal ingredients — written for healthy, manageable hair.
          </p>
        </header>

        <article className="overflow-hidden rounded-3xl border border-jj-gold/30 bg-white/75 md:grid md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-72 bg-jj-forest-soft/30 md:min-h-[420px]">
            <Image
              src="/images/hair-mist-mint-ad.png"
              alt="JJ Haircare Hair Mist"
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-contain p-6"
            />
          </div>
          <div className="flex flex-col justify-center p-6 md:p-10">
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-jj-nude">Featured · Hair care</p>
            <h2 className="mb-4 font-serif text-3xl leading-tight text-jj-black md:text-4xl">
              Does Hair Oil Moisturise Hair?
            </h2>
            <p className="mb-6 leading-relaxed text-jj-charcoal/75">
              Hair oil and hydration are different steps. Learn what oil can do, where a hair mist may fit, and how to keep a routine simple.
            </p>
            <Link
              href="/journal/oil-and-moisture"
              className="inline-flex min-h-11 w-fit items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive"
            >
              Read article
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <section aria-labelledby="latest-articles-heading" className="mt-12">
          <div className="mb-6 flex items-end justify-between border-b border-jj-gold/20 pb-4">
            <h2 id="latest-articles-heading" className="font-serif text-3xl text-jj-black md:text-4xl">Latest articles</h2>
            <p className="hidden text-sm text-jj-charcoal/60 sm:block">From the JJ Journal</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <article key={article.href} className="group overflow-hidden rounded-2xl border border-jj-gold/30 bg-white/70">
                <Link href={article.href} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-jj-forest-soft/20">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-jj-nude">{article.category}</p>
                    <h3 className="mb-3 font-serif text-2xl leading-tight text-jj-black group-hover:text-jj-olive">{article.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-jj-charcoal/70">{article.excerpt}</p>
                    <span className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-jj-forest underline underline-offset-4">
                      Read article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
