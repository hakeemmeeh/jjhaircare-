import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/natural-haircare-kenya";
const ARTICLE_TITLE = "Natural Haircare in Kenya: What to Look For";
const ARTICLE_DESCRIPTION = "A practical guide to plant-based haircare in Kenya, useful ingredients and simple routines for natural hair.";
export const metadata = pageMeta({ title: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION, path: ARTICLE_PATH });

export default function NaturalHaircareKenyaArticle() {
  const articleJsonLd = { "@context":"https://schema.org", "@type":"Article", headline:ARTICLE_TITLE, description:ARTICLE_DESCRIPTION, author:{"@type":"Organization",name:SITE_NAME,url:`${SITE_URL}/`}, publisher:{"@type":"Organization",name:SITE_NAME}, mainEntityOfPage:`${SITE_URL}${ARTICLE_PATH}` };
  return (
    <main id="main" className="flex min-h-screen flex-col bg-jj-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleJsonLd)}} />
      <Navbar />
      <article className="flex-1 bg-gradient-nude px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-jj-charcoal/70"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li>/</li><li><Link href="/journal" className="hover:underline">Journal</Link></li><li>/</li><li aria-current="page">Natural haircare in Kenya</li></ol></nav>
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">Kenya hair care guide</p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">Natural Haircare in Kenya: What to Look For</h1>
          <p className="mb-12 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">Natural hair in Kenya faces dryness, sun, dust and frequent styling. A useful routine starts with moisture and keeps the steps manageable.</p>

          <div className="space-y-10 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="why-natural"><h2 id="why-natural" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Why plant-based ingredients make sense</h2><p>Plant oils and butters can help soften hair, seal moisture and protect the ends. Water-based products add actual hydration. The best routine usually uses both, in amounts that suit your hair.</p></section>
            <section aria-labelledby="check-label"><h2 id="check-label" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Read the label</h2><ul className="list-disc space-y-3 pl-6"><li>Look for full ingredient lists, not vague claims.</li><li>Choose water or aloe first for daily hydration products.</li><li>Avoid a routine that relies on every product at once.</li><li>Check directions for porosity, scalp comfort and frequency.</li><li>Stop use and seek professional advice if irritation or unusual shedding continues.</li></ul></section>
            <section aria-labelledby="simple-routine"><h2 id="simple-routine" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">A simple weekly routine</h2><ol className="list-decimal space-y-3 pl-6"><li>Cleanse gently when build-up or scalp oil makes it necessary.</li><li>Refresh with <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4">Hair Mist</Link> on damp or dry hair.</li><li>Use <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4">Herbal Hair Oil</Link> in small amounts on scalp or strands as directed.</li><li>Add a <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4">moisturising hair butter</Link> to dry ends or richer styling days.</li></ol></section>
          </div>

          <aside className="mt-12 rounded-2xl border border-jj-gold/30 bg-white/60 p-6 md:p-8"><p className="mb-2 text-sm font-medium uppercase tracking-wider text-jj-nude">Need help choosing?</p><h2 className="font-serif text-2xl text-jj-black md:text-3xl">See products by routine step</h2><Link href="/products" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-jj-forest px-5 py-3 text-sm font-medium text-jj-paper">Browse products <ArrowUpRight className="h-4 w-4" /></Link></aside>
          <Link href="/journal" className="mt-12 inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4"><ArrowLeft className="h-4 w-4" />Back to the Journal</Link>
        </div>
      </article><Footer />
    </main>
  );
}
