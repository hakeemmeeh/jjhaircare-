import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/herbal-haircare-nairobi";
const ARTICLE_TITLE = "Herbal Haircare in Nairobi: A Simple Ingredient Guide";
const ARTICLE_DESCRIPTION = "Learn how common herbs and oils are used in the JJ Haircare range, and choose products by what your hair needs.";
export const metadata = pageMeta({ title: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION, path: ARTICLE_PATH });

export default function HerbalHaircareNairobiArticle() {
  const articleJsonLd = { "@context":"https://schema.org", "@type":"Article", headline:ARTICLE_TITLE, description:ARTICLE_DESCRIPTION, author:{"@type":"Organization",name:SITE_NAME,url:`${SITE_URL}/`}, publisher:{"@type":"Organization",name:SITE_NAME}, mainEntityOfPage:`${SITE_URL}${ARTICLE_PATH}` };
  return (
    <main id="main" className="flex min-h-screen flex-col bg-jj-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleJsonLd)}} />
      <Navbar />
      <article className="flex-1 bg-gradient-nude px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-jj-charcoal/70"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li>/</li><li><Link href="/journal" className="hover:underline">Journal</Link></li><li>/</li><li aria-current="page">Herbal haircare in Nairobi</li></ol></nav>
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">Ingredient guide · Nairobi, Kenya</p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">Herbal Haircare in Nairobi: A Simple Ingredient Guide</h1>
          <p className="mb-12 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">JJ Haircare products are made in small batches in Nairobi. Here is a simple overview of the herbs and oils used across the range.</p>

          <div className="space-y-8 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="hibiscus"><h2 id="hibiscus" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Hibiscus</h2><p>Hibiscus is used in the <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4">Hibiscus Hair Butter</Link>. It is paired with nourishing ingredients for softness and shine.</p></section>
            <section aria-labelledby="moringa"><h2 id="moringa" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Moringa</h2><p>Moringa is included in the <Link href="/products/moringa-hair-butter" className="font-medium text-jj-forest underline underline-offset-4">Moringa Hair Butter</Link>, a lighter option for twist-outs, protective styles and fine-to-medium strands.</p></section>
            <section aria-labelledby="qasil"><h2 id="qasil" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Qasil</h2><p>Qasil is one of the cleansing ingredients in the <Link href="/products/scalp-detox-mask" className="font-medium text-jj-forest underline underline-offset-4">Scalp Detox Mask</Link>. It is used as a gentle part of an occasional build-up care step.</p></section>
            <section aria-labelledby="oils"><h2 id="oils" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Oils and floral water</h2><p>Coconut, castor and sunflower oils feature in the <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4">Herbal Hair Oil</Link>. Floral water and aloe are used in <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4">Hair Mist</Link> for lightweight, water-based refreshment.</p></section>
            <section aria-labelledby="choose"><h2 id="choose" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">Choose by the step you need</h2><ul className="list-disc space-y-2 pl-6"><li>Hydrate: Hair Mist</li><li>Oil and nourish: Herbal Hair Oil</li><li>Seal and soften: Hibiscus or Moringa Hair Butter</li><li>Clean scalp build-up: Scalp Detox Mask</li></ul></section>
          </div>

          <aside className="mt-12 rounded-2xl border border-jj-gold/30 bg-white/60 p-6 md:p-8"><p className="mb-2 text-sm font-medium uppercase tracking-wider text-jj-nude">Not sure where to begin?</p><h2 className="font-serif text-2xl text-jj-black md:text-3xl">Take the four-question hair quiz</h2><Link href="/quiz" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-jj-forest px-5 py-3 text-sm font-medium text-jj-paper">Find my routine <ArrowUpRight className="h-4 w-4" /></Link></aside>
          <Link href="/journal" className="mt-12 inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4"><ArrowLeft className="h-4 w-4" />Back to the Journal</Link>
        </div>
      </article><Footer />
    </main>
  );
}
