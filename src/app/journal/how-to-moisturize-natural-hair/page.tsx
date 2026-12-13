import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const ARTICLE_PATH = "/journal/how-to-moisturize-natural-hair";
const ARTICLE_TITLE = "How to Moisturize Natural Hair: A Practical Guide";
const ARTICLE_DESCRIPTION =
  "Learn how to moisturize natural hair, keep 4C hair hydrated, identify signs of dryness and build a simple natural haircare routine.";
const ARTICLE_IMAGE = `${SITE_URL}/images/complete-natural-collection.png`;

export const metadata = pageMeta({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  path: ARTICLE_PATH,
});

export default function HowToMoisturizeNaturalHairArticle() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: ARTICLE_IMAGE,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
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
              <li aria-current="page" className="text-jj-black">How to moisturize natural hair</li>
            </ol>
          </nav>

          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-jj-nude">
            Natural hair guide · Nairobi, Kenya
          </p>
          <h1 className="mb-6 font-serif text-4xl leading-tight text-jj-black md:text-6xl">
            How to Moisturize Natural Hair: A Practical Guide
          </h1>
          <p className="mb-8 text-xl leading-relaxed text-jj-charcoal/80 md:text-2xl">
            A simple routine starts by adding water, then using conditioning products only where they help. You do not need a long list of products or the same schedule as someone else.
          </p>
          <figure className="mb-12 overflow-hidden rounded-2xl border border-jj-gold/20 bg-white/60">
            <div className="relative aspect-[16/9]">
              <Image
                src="/images/complete-natural-collection.png"
                alt="JJ Haircare collection with Hair Mist, Herbal Hair Oil, Scalp Detox Mask and hair butters"
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="px-4 py-3 text-sm text-jj-charcoal/70">
              Different products can play different roles in a natural hair routine.
            </figcaption>
          </figure>

          <div className="space-y-12 text-base leading-8 text-jj-charcoal/85 md:text-lg">
            <section aria-labelledby="hydrate-naturally">
              <h2 id="hydrate-naturally" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                How Do I Hydrate My Hair Naturally?
              </h2>
              <p className="mb-6">
                Add water to your hair with water or a water-based product, then use a conditioner, cream or butter if your hair needs more softness. A small amount of oil can help condition and lubricate strands, but oil does not add water.
              </p>
              <h3 className="mb-2 font-serif text-2xl text-jj-black">Practical tips</h3>
              <p>
                Apply a water-based moisturiser or mist to damp or dry hair according to its directions. JJ Haircare{" "}
                <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Hair Mist
                </Link>{" "}
                is a lightweight spray intended to refresh hair between wash days. If you want more conditioning, follow with a cream or butter where needed. Oils may help reduce friction and moisture loss as part of a routine; they are not a substitute for hydration. A separate oil-based step, such as JJ Haircare{" "}
                <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Herbal Hair Oil
                </Link>
                , may be useful depending on your hair. For more, read{" "}
                <Link href="/journal/oil-and-moisture" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  what hair oil actually does
                </Link>, which explains the difference.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">A simple example</h3>
              <p>
                After washing, start with damp hair and apply your usual water-based conditioner or moisturiser. Add a small amount of oil or butter to the lengths or ends if they feel like they need extra conditioning. Use only the steps your hair responds well to.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">Mistakes to avoid</h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Expecting oil alone to hydrate hair.</li>
                <li>Layering several products at once before seeing how your hair responds.</li>
                <li>Adding more product when hair may need cleansing or conditioning instead.</li>
              </ul>
            </section>

            <section aria-labelledby="homemade-moisturizer">
              <h2 id="homemade-moisturizer" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                What Is the Best Homemade Moisturizer for Hair?
              </h2>
              <p className="mb-6">
                There is no single best homemade moisturiser for everyone. Water-based hydration and oil-based conditioning do different things, and what feels comfortable depends on your hair and how you use a product.
              </p>
              <h3 className="mb-2 font-serif text-2xl text-jj-black">Practical tips</h3>
              <p>
                Some people explore ingredients such as aloe vera or honey in home routines for the feel they provide. Consider personal sensitivities and how an ingredient is meant to be used. Water-based mixtures can spoil if they are not properly preserved and stored, so avoid making and keeping unpreserved mixtures. A properly formulated, ready-made product can be more convenient because it is made for use as directed.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">A simple example</h3>
              <p>
                If you want a quick refresh between wash days, a ready-to-use mist may be simpler than preparing a mixture at home. If you prefer a DIY approach, research ingredients and safety carefully, and do not assume a homemade mixture can be stored.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">Mistakes to avoid</h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Assuming a natural ingredient is suitable for everyone or every use.</li>
                <li>Keeping water-based homemade mixtures without an appropriate preservative.</li>
                <li>Confusing oil-based conditioning with adding water to the hair.</li>
              </ul>
            </section>

            <section aria-labelledby="4c-moisture">
              <h2 id="4c-moisture" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                How to Keep 4C Hair Moisturized Daily?
              </h2>
              <p className="mb-6">
                Keep the routine gentle and refresh 4C hair when it needs it; there is no one schedule that suits everyone. Work in small sections, use a water-based step when hair feels dry, and give extra attention to the ends.
              </p>
              <h3 className="mb-2 font-serif text-2xl text-jj-black">Practical tips</h3>
              <p>
                Lightly refresh with water or a suitable water-based product, then smooth it through each section. For a lightweight spray between wash days,{" "}
                <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Hair Mist
                </Link>{" "}
                is one option. Apply a conditioning product where needed, especially to the lengths and ends. A loose protective style can make daily handling simpler, and a satin or silk scarf, bonnet or pillowcase may reduce friction while you sleep. Explore{" "}
                <Link href="/products/moringa-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Moringa Hair Butter
                </Link>{" "}
                for natural, curly and coily hair (3A–4C), especially fine-to-medium strands that need moisture without heavy buildup; it is also suited to protective styling and twist-outs. For dry, damaged or colour-treated hair (3A–4C),{" "}
                <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Hibiscus Hair Butter
                </Link>{" "}
                is a richer option described for thick, high-porosity hair that needs deep, longer-lasting moisture. You can also read our{" "}
                <Link href="/journal/natural-haircare-kenya" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  simple natural haircare routine guide
                </Link>.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">A realistic routine example</h3>
              <p>
                On a day your hair feels dry, lightly mist or dampen it, work in sections and apply a little conditioner or butter to the areas that need it. At night, secure the style gently with satin or silk protection. On wash day, cleanse and condition as needed, then style with a manageable number of products. For ideas on ingredients used across the range, see our{" "}
                <Link href="/journal/herbal-haircare-nairobi" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  herbal haircare ingredient guide
                </Link>.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">Mistakes to avoid</h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Applying more and more product when a light refresh may be enough.</li>
                <li>Unnecessary detangling or restyling that adds friction and handling.</li>
                <li>Wearing a protective style that feels uncomfortably tight.</li>
              </ul>
            </section>

            <section aria-labelledby="lacking-moisture">
              <h2 id="lacking-moisture" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                How to Tell If Your Hair Is Lacking Moisture?
              </h2>
              <p className="mb-6">
                Hair may feel dry when it is rough or stiff, the ends feel dry, it tangles more easily, looks dull or frizzy, or feels brittle. These signs can have other causes too; they are not a medical diagnosis or a definitive moisture test.
              </p>
              <h3 className="mb-2 font-serif text-2xl text-jj-black">Practical tips</h3>
              <p>
                Notice how your hair feels after washing and conditioning, how easy it is to manage, and whether it stays comfortable between wash days. Try one small routine change at a time: use a water-based moisturiser, condition as directed, and reduce unnecessary friction. Hair porosity can affect how products feel, but it does not point to one universal product. Our{" "}
                <Link href="/journal/hair-porosity" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                  Hair Porosity Guide
                </Link>{" "}
                shares simple ways to understand how your hair responds.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">A simple check</h3>
              <p>
                After your next wash, condition your hair as usual and observe its feel once it is dry and as you style it. If it remains stiff or difficult to manage, review whether your routine includes enough water-based conditioning before adding more oil or butter.
              </p>
              <h3 className="mb-2 mt-5 font-serif text-2xl text-jj-black">Mistakes to avoid</h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Treating one sign, such as frizz, as proof that hair needs more oil.</li>
                <li>Making several routine changes at once, which makes it hard to tell what helped.</li>
                <li>Using more product without considering cleansing, conditioning or handling.</li>
              </ul>
            </section>
          </div>

          <aside className="mt-12 rounded-2xl border border-jj-gold/30 bg-white/60 p-6 md:p-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-jj-nude">Keep learning</p>
            <h2 className="font-serif text-2xl text-jj-black md:text-3xl">Build a routine that fits your hair</h2>
            <p className="mt-3 leading-relaxed text-jj-charcoal/75">
              Explore more practical guidance on hair oils, porosity and natural haircare.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-jj-forest px-5 py-3 text-sm font-medium text-jj-paper transition-colors hover:bg-jj-forest-soft">
                Explore the product collection <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/journal" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-jj-forest/30 px-5 py-3 text-sm font-medium text-jj-forest transition-colors hover:bg-jj-forest/5">
                Browse the Journal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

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
