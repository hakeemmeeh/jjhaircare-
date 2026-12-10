import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/oil-and-moisture";
const ARTICLE_TITLE = "Does Hair Oil Moisturise Hair?";
const ARTICLE_META_TITLE = "Does Oil Moisturize Hair? What Hair Oil Actually Does";
const ARTICLE_DESCRIPTION =
  "Does oil moisturize hair? Learn how hair oils work, why they don't add water, and how to combine hair mist, oil and hair butter in your routine.";

export const metadata = pageMeta({
  title: ARTICLE_META_TITLE,
  description: ARTICLE_DESCRIPTION,
  path: ARTICLE_PATH,
});

export default function OilAndMoistureArticlePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `${SITE_URL}/images/hair-mist-mint-ad.png`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: `${SITE_URL}${ARTICLE_PATH}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/journal` },
      { "@type": "ListItem", position: 3, name: ARTICLE_TITLE, item: `${SITE_URL}${ARTICLE_PATH}` },
    ],
  };

  return (
    <main id="main" className="flex min-h-screen flex-col bg-jj-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Navbar />

      <article className="flex-1 bg-gradient-nude px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-jj-charcoal/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/journal" className="underline-offset-4 hover:underline">Journal</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-jj-black">Oil and moisture</li>
            </ol>
          </nav>

          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">
            Hair care guide · Nairobi, Kenya
          </p>
          <h1 className="mb-8 font-serif text-4xl leading-tight text-jj-black md:text-6xl">
            Does Hair Oil Moisturise Hair?
          </h1>
          <p className="mb-5 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">
            Does hair oil moisturize hair? Not by adding water. Hydration means adding water to hair. Oils are generally emollient or occlusive ingredients that can condition and soften strands, improve lubrication, reduce friction and, depending on the oil and how it is used, help limit moisture loss.
          </p>
          <p className="mb-12 leading-relaxed text-jj-charcoal/80 md:text-lg">
            Different oils and formulas behave differently, and results depend on the product and your routine. Oil can be part of a moisturising routine, but it does not replace water-based hydration or conditioning.
          </p>

          <div className="space-y-10 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="oil-role">
              <h2 id="oil-role" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                What Does Hair Oil Actually Do?
              </h2>
              <p className="mb-4">
                Oils do not all behave the same way, and not every oil penetrates the hair shaft. Depending on the oil, formula and use, hair oil may:
              </p>
              <ul className="list-disc space-y-3 pl-6">
                <li><strong>Help soften hair:</strong> Oils can improve how strands feel and make hair easier to manage.</li>
                <li><strong>Reduce friction:</strong> Lubrication can reduce friction between strands during handling and styling.</li>
                <li><strong>Add shine:</strong> Some oils can smooth the hair surface and improve its appearance.</li>
                <li><strong>Help limit moisture loss:</strong> Some oils can help slow water loss when used as part of a suitable routine.</li>
              </ul>
            </section>

            <section aria-labelledby="dry-after-oiling">
              <h2 id="dry-after-oiling" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                Why Does Hair Still Feel Dry After Oiling?
              </h2>
              <p>
                Applying oil to dry hair does not necessarily address dryness because oil does not supply water. Other things to consider include:
              </p>
              <ul className="mt-4 list-disc space-y-3 pl-6">
                <li>Your routine may need a water-based moisturising or conditioning product.</li>
                <li>Using too much oil may leave hair feeling greasy or weighed down.</li>
                <li>Your hair may need cleansing or conditioning rather than another layer of oil.</li>
                <li>Your hair’s needs can vary with its texture, condition and routine.</li>
              </ul>
              <p className="mt-4">
                This does not mean oil always makes hair drier. It means oil alone may not meet every hair-care need.
              </p>
            </section>

            <section aria-labelledby="combine-products">
              <h2 id="combine-products" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                How to Combine Hair Mist, Hair Oil and Hair Butter
              </h2>
              <p className="mb-4">
                Here is one possible routine, not a required LOC/LCO method:
              </p>
              <ol className="list-decimal space-y-3 pl-6">
                <li>
                  Start with clean, damp hair or refresh with a water-based product such as{" "}
                  <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Hair Mist
                  </Link>.
                </li>
                <li>
                  Use a small amount of{" "}
                  <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Herbal Hair Oil
                  </Link>{" "}
                  where appropriate to help condition and lubricate strands.
                </li>
                <li>
                  Apply a hair butter where richer conditioning and softness are needed, such as{" "}
                  <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Hibiscus Hair Butter
                  </Link>{" "}
                  or{" "}
                  <Link href="/products/moringa-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Moringa Hair Butter
                  </Link>.
                </li>
                <li>Adjust the amount to your hair thickness, texture and how your hair responds.</li>
              </ol>
              <p className="mt-4">
                This is an example, not a mandatory routine. Not everyone needs all three products every day; follow each product’s directions and keep the steps that suit your hair.
              </p>
            </section>

            <section aria-labelledby="porosity-and-oil">
              <h2 id="porosity-and-oil" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                Does Hair Porosity Affect How You Use Oil?
              </h2>
              <p>
                Hair porosity can influence how hair responds to products and how much oil feels comfortable. There is no single oil that is best for every low- or high-porosity head of hair. Read our{" "}
                <Link href="/journal/hair-porosity" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Hair Porosity Guide
                </Link>{" "}
                for more on noticing what works for your hair.
              </p>
            </section>

            <section aria-labelledby="oil-faq">
              <h2 id="oil-faq" className="mb-5 font-serif text-3xl text-jj-black md:text-4xl">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-jj-black/10 border-y border-jj-black/10">
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Does oil moisturize hair or just seal in moisture?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Oil does not add water, but it can soften hair, improve lubrication and help reduce moisture loss.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Should I apply hair oil to wet or dry hair?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">It depends on the product and your goal. Some routines use oil after a water-based product; a small amount on dry lengths may also add shine and softness. Follow the product directions.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Can I use hair oil without a leave-in conditioner?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Yes, oil can still provide cosmetic benefits, but it does not replace water-based hydration or conditioning.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Why does my hair feel dry even after applying oil?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Oil does not supply water, so oil alone may not address a need for water-based hydration or conditioning.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Can I use hair oil every day?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Frequency depends on the product, your hair and the amount used. Daily application is not necessary for everyone.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Can too much hair oil cause build-up?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Yes. Excess product can accumulate, weigh hair down or make it feel greasy. Use an amount that feels suitable and cleanse when needed.</p>
                </details>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-relaxed text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                    Is hair butter the same as hair oil?
                    <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">They have different textures and roles. Hair butter is generally richer and creamier, while hair oil is typically more fluid.</p>
                </details>
              </div>
            </section>

            <section aria-labelledby="related-guides">
              <h2 id="related-guides" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                More Hair-Care Reading
              </h2>
              <ul className="space-y-2">
                <li>
                  <Link href="/journal/natural-haircare-kenya" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Natural Haircare in Kenya: What to Look For
                  </Link>{" "}
                  covers water-based products, oils and butters in a simple routine.
                </li>
                <li>
                  <Link href="/journal/herbal-haircare-nairobi" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                    Herbal Haircare in Nairobi: A Simple Ingredient Guide
                  </Link>{" "}
                  introduces ingredients used across the JJ Haircare range.
                </li>
              </ul>
            </section>
          </div>

          <aside aria-labelledby="related-video" className="mt-12 rounded-2xl border border-jj-gold/30 bg-white/60 p-6 md:p-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-jj-nude">From Follow Along</p>
            <h2 id="related-video" className="font-serif text-2xl text-jj-black md:text-3xl">
              Watch the short version
            </h2>
            <p className="mt-3 leading-relaxed text-jj-charcoal/75">
              This guide expands on the oil-and-moisture tip we shared on social.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://www.tiktok.com/@jj_herbal_haircare/video/7705094188991401236"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-jj-forest px-5 py-3 text-sm font-medium text-jj-paper transition-colors hover:bg-jj-forest-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-forest"
              >
                Watch on TikTok
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/jj_haircareke/reel/DfaNBl8IxTb/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-jj-forest/30 px-5 py-3 text-sm font-medium text-jj-forest transition-colors hover:bg-jj-forest/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-forest"
              >
                Watch on Instagram
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>

          <section aria-labelledby="shop-products" className="mt-12 border-t border-jj-gold/20 pt-8">
            <h2 id="shop-products" className="font-serif text-2xl text-jj-black md:text-3xl">
              Explore the products mentioned
            </h2>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/products/hair-mist" className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                JJ Haircare Hair Mist <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products/herbal-hair-oil" className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                JJ Haircare Herbal Hair Oil <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products/hibiscus-hair-butter" className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                JJ Haircare Hibiscus Hair Butter <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products/moringa-hair-butter" className="inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                JJ Haircare Moringa Hair Butter <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <Link
            href="/journal"
            className="mt-12 inline-flex min-h-11 items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to the Journal
          </Link>
        </div>
      </article>
      <Footer />
    </main>
  );
}
