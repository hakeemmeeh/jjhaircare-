import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/oil-and-moisture";
const ARTICLE_TITLE = "Does Hair Oil Moisturise Hair?";
const ARTICLE_DESCRIPTION =
  "Learn how hair oil and hydration differ, where a hair mist can fit in a routine, and how to use JJ Haircare products as directed.";

export const metadata = pageMeta({
  title: ARTICLE_TITLE,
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
          <p className="mb-12 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">
            Oil and hydration are not the same step. Hair oil can help soften hair and add shine, but oil on its own does not add water. If your hair still feels dry after oiling, adding more oil may not be the answer.
          </p>

          <div className="space-y-8 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="oil-role">
              <h2 id="oil-role" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                What does hair oil do?
              </h2>
              <p>
                Hair oil is one possible part of a routine. Depending on the product and your hair, it may help hair feel softer or look shinier. It is different from a water-based product, so applying oil alone is not the same as adding hydration.
              </p>
              <p className="mt-4">
                If your hair still feels dry after applying oil, consider adding a{" "}
                <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  water-based hair mist
                </Link>{" "}
                to your routine. A hair mist can help refresh your strands between wash days.
              </p>
              <p className="mt-4">
                Although oil does not provide water-based hydration, it can still play an important role in a hair care routine. A{" "}
                <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  natural herbal hair oil
                </Link>{" "}
                can help nourish the strands, improve softness and reduce breakage.
              </p>
              <p className="mt-4">
                That is the idea behind our short video: oil can have a place in your routine, but it should not be treated as a substitute for every other kind of hair care. Your routine can be simple, and it should work for your hair rather than follow a fixed formula.
              </p>
            </section>

            <section aria-labelledby="hair-mist">
              <h2 id="hair-mist" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                Where can a hair mist fit?
              </h2>
              <p>
                JJ Haircare Hair Mist is made for a quick refresh between wash days. Its directions are to hold the bottle about 15–20 cm from the hair, mist evenly over damp or dry hair, then smooth through with your hands or a brush. Follow the product directions and adjust how often you use it to suit your routine.
              </p>
              <p className="mt-4">
                If you also use hair oil, start with a small amount and follow its label directions. You do not need to use every product every day; notice how your hair responds and keep the routine comfortable and manageable.
              </p>
              <p className="mt-4">
                For hair that needs richer conditioning, a creamy hair butter can complement your routine. Products containing shea butter and aloe vera can help soften dry strands and support moisture retention. Explore{" "}
                <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  hibiscus hair butter for natural hair
                </Link>
                .
              </p>
            </section>

            <section aria-labelledby="simple-routine">
              <h2 id="simple-routine" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                A simple way to rethink your routine
              </h2>
              <ol className="list-decimal space-y-3 pl-6">
                <li>Check whether your routine includes a water-based product, not only oil.</li>
                <li>Use products according to their directions, beginning with a small amount where appropriate.</li>
                <li>Give your hair time to respond before adding more steps or product.</li>
              </ol>
              <p className="mt-4">
                Hair and scalp needs vary. If you have ongoing scalp discomfort or unusual hair loss, ask a qualified health professional rather than relying on a cosmetic product to address it.
              </p>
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
