import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/hair-porosity";
const ARTICLE_TITLE = "Hair Porosity: How to Tell What Your Hair Needs";
const ARTICLE_DESCRIPTION = "A short guide to low, medium and high porosity hair, with simple at-home checks and routine tips.";

export const metadata = pageMeta({ title: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION, path: ARTICLE_PATH });

export default function HairPorosityArticle() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION, author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: { "@type": "Organization", name: SITE_NAME }, mainEntityOfPage: `${SITE_URL}${ARTICLE_PATH}`,
  };

  return (
    <main id="main" className="flex min-h-screen flex-col bg-jj-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Navbar />
      <article className="flex-1 bg-gradient-nude px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-jj-charcoal/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true">/</li>
              <li><Link href="/journal" className="hover:underline">Journal</Link></li><li aria-hidden="true">/</li>
              <li aria-current="page" className="text-jj-black">Hair porosity</li>
            </ol>
          </nav>
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">Hair care guide · Nairobi, Kenya</p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">Hair Porosity: How to Tell What Your Hair Needs</h1>
          <p className="mb-12 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">
            Hair porosity means how easily your hair takes in and holds water. It can help you choose a routine, but it does not define your hair for life.
          </p>

          <div className="space-y-10 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="quick-check">
              <h2 id="quick-check" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Try a simple slip test</h2>
              <p>Place a clean strand of shed hair in a glass of water for about ten minutes. If it stays near the surface, your hair may have low porosity. If it sinks slowly, it may be medium. If it sinks quickly, it may be high.</p>
              <p className="mt-4">This is only a clue. Hair damage, oils, styling and timing can affect the result. Notice how your hair feels after washing and how long it stays moisturised instead of relying on one test.</p>
            </section>

            <section aria-labelledby="porosity-types">
              <h2 id="porosity-types" className="mb-4 font-serif text-3xl text-jj-black md:text-4xl">The three common types</h2>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-jj-gold/30 bg-white/60 p-5"><h3 className="font-serif text-2xl text-jj-black">Low porosity</h3><p className="mt-2">The cuticle may be tightly closed. Hair can take a while to wet and dry, and heavy products may sit on the surface.</p></div>
                <div className="rounded-2xl border border-jj-gold/30 bg-white/60 p-5"><h3 className="font-serif text-2xl text-jj-black">Medium porosity</h3><p className="mt-2">Moisture often enters and leaves at a manageable rate. A balanced routine of hydration, sealing and occasional deep care usually works well.</p></div>
                <div className="rounded-2xl border border-jj-gold/30 bg-white/60 p-5"><h3 className="font-serif text-2xl text-jj-black">High porosity</h3><p className="mt-2">Hair may absorb water quickly and still feel dry soon after. It can benefit from regular moisture, gentle handling and richer butters on the ends.</p></div>
              </div>
            </section>

            <section aria-labelledby="simple-routine">
              <h2 id="simple-routine" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Keep the routine simple</h2>
              <ol className="list-decimal space-y-3 pl-6">
                <li>Add a water-based step such as <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4">Hair Mist</Link> when hair feels dry.</li>
                <li>Use a small amount of <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4">Herbal Hair Oil</Link> to soften and support the ends.</li>
                <li>Choose a butter for richer moisture when needed; it is not necessary to use every product every day.</li>
              </ol>
            </section>
          </div>

          <aside className="mt-12 rounded-2xl border border-jj-gold/30 bg-white/60 p-6 md:p-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-jj-nude">Prefer a routine recommendation?</p>
            <h2 className="font-serif text-2xl text-jj-black md:text-3xl">Answer four short questions</h2>
            <Link href="/quiz" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-jj-forest px-5 py-3 text-sm font-medium text-jj-paper">Find my routine <ArrowUpRight className="h-4 w-4" /></Link>
          </aside>

          <Link href="/journal" className="mt-12 inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4"><ArrowLeft className="h-4 w-4" />Back to the Journal</Link>
        </div>
      </article>
      <Footer />
    </main>
  );
}
