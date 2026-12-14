import Link from "next/link";
import { clip, seoTitle, SITE_URL } from "@/lib/seo";
import { Bike, Check, ChevronDown, MessageCircle, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import { whatsappOrderUrl, WHATSAPP_NUMBER, PHONE_DISPLAY } from "@/data/site-config";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";

/** Curated 3-product routines. The current product is always first; the other two complement it. */
const ROUTINE_FOR: Record<string, [string, string]> = {
  "herbal-hair-oil": ["hibiscus-hair-butter", "hair-mist"],
  "scalp-detox-mask": ["moringa-hair-butter", "hair-mist"],
  "hibiscus-hair-butter": ["herbal-hair-oil", "hair-mist"],
  "moringa-hair-butter": ["scalp-detox-mask", "herbal-hair-oil"],
  "hair-mist": ["herbal-hair-oil", "hibiscus-hair-butter"],
};

const SCALP_MASK_FAQS = [
  {
    question: "What does a scalp detox mask do?",
    answer: "It is a cleansing step designed to help remove product build-up and cleanse the scalp and hair.",
  },
  {
    question: "Is the JJ Haircare Scalp Detox Mask suitable for all hair types?",
    answer: "Yes. The product information presents it as suitable for all hair types, especially where there is product build-up, dry or itchy scalp, or flakiness.",
  },
  {
    question: "Can I use this mask on colour-treated hair?",
    answer: "The existing product information says it is safe for colour-treated hair. Follow the directions on the tube.",
  },
  {
    question: "How often should I use a scalp detox mask?",
    answer: "The product directions recommend using it 1–2 times a week.",
  },
  {
    question: "How long should I leave the mask on?",
    answer: "Leave it on for 20–30 minutes, then rinse thoroughly with lukewarm water, as directed.",
  },
  {
    question: "Does a scalp detox mask remove product build-up?",
    answer: "Removing build-up is one of the stated benefits of this mask. Use it as directed as part of your cleansing routine.",
  },
  {
    question: "What are the featured ingredients in JJ Haircare Scalp Detox Mask?",
    answer: "The featured ingredients are Qasil, flaxseed, honey, rice protein and vitamin B5. The complete ingredient list is printed on the product tube.",
  },
  {
    question: "Is this product suitable for a dry or itchy scalp?",
    answer: "The product information lists dry or itchy scalp and flakiness among the situations it is intended for. It is a cosmetic product, not a treatment for a scalp condition.",
  },
];

const MORINGA_HAIR_BUTTER_FAQS = [
  {
    question: "Is Moringa Hair Butter suitable for 4C hair?",
    answer: "Yes. It is described for natural, curly and coily hair from 3A to 4C, including 4C hair.",
  },
  {
    question: "Can I use it on fine natural hair?",
    answer: "The product guidance says it is especially suited to fine-to-medium strands. Start with a small amount and adjust to your hair.",
  },
  {
    question: "Can I use it for twist-outs and protective styles?",
    answer: "Yes. The product information lists protective styling and twist-outs as suitable uses.",
  },
  {
    question: "Does hair butter replace a water-based moisturiser?",
    answer: "No. Hair butter can condition and soften hair, but it does not add water. Use a water-based moisturiser when your hair needs hydration.",
  },
  {
    question: "How much hair butter should I apply?",
    answer: "Start with a small amount, then adjust according to your hair length, thickness and styling needs.",
  },
  {
    question: "Can I apply it to damp or dry hair?",
    answer: "Yes. The directions say to start with clean hair, damp or dry.",
  },
  {
    question: "What are the featured ingredients?",
    answer: "The featured ingredients are moringa oil and shea butter. The full ingredient list is printed on the jar.",
  },
];

const HAIR_MIST_FAQS = [
  {
    question: "Can I use Hair Mist every day?",
    answer: "The product is described as an everyday mist. Reapply through the day whenever your hair needs a refresh, adjusting to your hair's needs.",
  },
  {
    question: "Can I apply Hair Mist to dry hair?",
    answer: "Yes. The directions say to mist evenly over damp or dry hair.",
  },
  {
    question: "Is Hair Mist suitable for 4C hair?",
    answer: "Yes. It is suitable for all hair types, especially curly and coily hair from 3A to 4C.",
  },
  {
    question: "Can I use Hair Mist between wash days?",
    answer: "Yes. It is designed to refresh hair between wash days and can be reapplied when your hair needs a refresh.",
  },
  {
    question: "Does Hair Mist replace hair oil or hair butter?",
    answer: "No. Hair Mist is a lightweight spray for refreshing hair; hair oil and hair butter are separate conditioning steps.",
  },
  {
    question: "Can I use Hair Mist before applying hair butter?",
    answer: "Yes. It can be used as a lightweight step before hair butter when layering products.",
  },
  {
    question: "Does Hair Mist help reduce frizz?",
    answer: "Reducing frizz is one of the listed product benefits. It is also described as suitable for refreshing hair and adding shine.",
  },
  {
    question: "Is Hair Mist suitable for colour-treated hair?",
    answer: "Yes. The product information says it is safe for colour-treated hair.",
  },
];

const BUNDLE_DISCOUNT = 0.1; // 10% off when buying the routine

function priceOf(p?: string): number {
  return p ? Number(p.replace(/[^0-9]/g, "")) || 0 : 0;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  const name = product.name.replace("JJ Haircare ", "");
  const isHibiscusHairButter = product.slug === "hibiscus-hair-butter";
  const title = isHibiscusHairButter
    ? "Hibiscus Hair Butter in Kenya"
    : `${name} in Nairobi, Kenya`;
  const lead = `${name}${product.price ? ` (${product.price})` : ""}, made in Nairobi. `;
  const tail = " Order on WhatsApp.";
  const description = isHibiscusHairButter
    ? "Discover JJ Haircare Hibiscus Hair Butter, made with hibiscus extract, shea butter, aloe vera and natural oils. Nourish dry hair, enhance shine and reduce breakage. Order in Kenya."
    : lead + clip(product.description, 155 - lead.length - tail.length) + tail;
  const ogImage = product.ogImage ?? product.image;
  return {
    title: seoTitle(title),
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { type: "website", url: `/products/${product.slug}`, siteName: "JJ Haircare", locale: "en_KE", title, description, images: [{ url: ogImage, width: 1200, height: 630, alt: name }] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }
  const isHerbalHairOil = product.slug === "herbal-hair-oil";
  const isScalpDetoxMask = product.slug === "scalp-detox-mask";
  const isMoringaHairButter = product.slug === "moringa-hair-butter";
  const isHairMist = product.slug === "hair-mist";

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: [product.image, ...(product.gallery ?? [])].map((src) => `${SITE_URL}${src}`),
    url: `${SITE_URL}/products/${product.slug}`,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'JJ Haircare',
    },
    ...(product.aggregateRating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.aggregateRating.ratingValue,
            bestRating: 5,
            worstRating: 1,
            reviewCount: product.aggregateRating.reviewCount,
          },
        }
      : {}),
    ...(product.price
      ? {
          offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/products/${product.slug}`,
            priceCurrency: 'KES',
            price: product.price.replace(/[^0-9.]/g, ''),
            ...(product.availability
              ? { availability: `https://schema.org/${product.availability}` }
              : {}),
            itemCondition: 'https://schema.org/NewCondition',
            hasMerchantReturnPolicy: {
              '@type': 'MerchantReturnPolicy',
              applicableCountry: 'KE',
              returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
              merchantReturnDays: 30,
              returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
              url: `${SITE_URL}/returns`,
            },
            shippingDetails: {
              '@type': 'OfferShippingDetails',
              shippingDestination: [
                { '@type': 'DefinedRegion', addressCountry: 'KE', addressRegion: 'Nairobi' },
                { '@type': 'DefinedRegion', addressCountry: 'KE' },
              ],
            },
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: product.name.replace("JJ Haircare ", ""), item: `${SITE_URL}/products/${product.slug}` },
    ],
  };

  const routineSlugs = ROUTINE_FOR[product.slug] ?? [];
  const routine = [product, ...routineSlugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p))];
  const individualTotal = routine.reduce((sum, p) => sum + priceOf(p.price), 0);
  const bundlePrice = Math.round(individualTotal * (1 - BUNDLE_DISCOUNT));
  const savings = individualTotal - bundlePrice;
  const bundleMessage =
    `Hi JJ Haircare, I'd like to order the routine bundle:\n` +
    routine.map((p) => `• ${p.name} (${p.price})`).join("\n") +
    `\n\nIndividual total: ${individualTotal.toLocaleString()} KES\nBundle price (save ${Math.round(BUNDLE_DISCOUNT * 100)}%): ${bundlePrice.toLocaleString()} KES`;

  return (
    <main id="main" className="bg-jj-ivory min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      
      <div className="flex-1 pt-28 pb-24 md:pt-32">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
            
            {/* Left: Product Image */}
            <div className="w-full lg:sticky lg:top-32 lg:w-1/2 lg:self-start">
              <ProductGallery
                images={[product.image, ...(product.gallery ?? [])]}
                alt={product.name}
                aspect={product.imageAspect ?? "aspect-[4/5]"}
              />
            </div>

            {/* Right: Product Details */}
            <div className="w-full lg:w-1/2 lg:py-10">
              <nav aria-label="Breadcrumb" className="mb-5 text-sm text-jj-charcoal/70">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link
                    href="/"
                    className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-jj-black hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest"
                  >
                    Home
                  </Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link
                    href="/products"
                    className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-jj-black hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest"
                  >
                    Products
                  </Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-jj-black">{product.name.replace("JJ Haircare ", "")}</li>
                </ol>
              </nav>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-jj-nude" />
                <p className="text-jj-nude text-sm uppercase tracking-wider font-medium">Natural hair care · Nairobi, Kenya</p>
              </div>

              <h1 className="font-serif text-4xl md:text-6xl text-jj-black mb-2 leading-tight">{product.name}</h1>
              <p className="text-xl md:text-2xl text-jj-olive font-medium mb-2">{product.price ?? "Message us for price"}</p>
              {product.size && (
                <p className="text-sm font-mono text-jj-gold uppercase tracking-widest mb-8">{product.size}</p>
              )}
              
              <p className="text-lg text-jj-charcoal/80 font-light leading-relaxed mb-4">
                {product.description}
              </p>
              <div className="mb-6 rounded-2xl border border-jj-black/10 bg-white/60 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-jj-gold mb-2">Good for</p>
                <p className="text-sm text-jj-charcoal/80 leading-relaxed">{product.hairTypes}</p>
              </div>
              <p className="text-base text-jj-charcoal/70 font-light leading-relaxed mb-8">
                Made in Nairobi, Kenya. Order on WhatsApp or call{" "}
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="underline underline-offset-4 hover:text-jj-black">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>

              <a
                href={whatsappOrderUrl(`Hi JJ Haircare, I'd like to order the ${product.name.replace("JJ Haircare ", "")}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex w-full lg:w-auto items-center justify-center gap-2.5 rounded-full bg-jj-black hover:bg-jj-olive text-white font-medium px-10 py-5 uppercase tracking-widest text-sm transition-colors duration-300 shadow-lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Order on WhatsApp{product.price ? ` — ${product.price}` : ""}
              </a>
              <p className="mt-3 hidden text-sm text-jj-charcoal/70 lg:block">
                WhatsApp opens with your order message ready. Review it and tap Send to place your order.
              </p>

              <ul className="mt-6 mb-10 grid gap-3 sm:grid-cols-2">
                <li className="flex items-center gap-3 rounded-2xl border border-jj-black/10 bg-white/60 px-4 py-3">
                  <Bike className="h-5 w-5 shrink-0 text-jj-gold" aria-hidden="true" />
                  <span className="text-sm text-jj-charcoal/80"><strong className="font-medium text-jj-black">Nairobi:</strong> delivered by rider</span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-jj-black/10 bg-white/60 px-4 py-3">
                  <Package className="h-5 w-5 shrink-0 text-jj-gold" aria-hidden="true" />
                  <span className="text-sm text-jj-charcoal/80"><strong className="font-medium text-jj-black">Other towns:</strong> sent by parcel</span>
                </li>
              </ul>

              {/* Collapsible details */}
              <div className="border-t border-jj-black/10">
                {[
                  {
                    title: "Key Benefits",
                    body: (
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {product.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-3 text-jj-charcoal/80 font-light">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jj-black text-white">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                  ...(!isHerbalHairOil && !isScalpDetoxMask && !isMoringaHairButter && !isHairMist
                    ? [{
                        title: "How to Use",
                        body: (
                          <ol className="space-y-3 text-jj-charcoal/80 font-light leading-relaxed">
                            {product.howToUse.split("\n").filter(Boolean).map((step, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-jj-black/30 font-mono text-xs text-jj-black">
                                  {i + 1}
                                </span>
                                <span>{step.replace(/^\s*\d+[.)]\s*/, "")}</span>
                              </li>
                            ))}
                          </ol>
                        ),
                      }]
                    : []),
                  {
                    title: "Ingredients",
                    body: <p className="text-jj-charcoal/70 font-light leading-relaxed">{product.ingredients}</p>,
                  },
                ].map((item, i) => (
                  <details key={item.title} open={i === 0} className="group border-b border-jj-black/10">
                    <summary className="flex items-center justify-between cursor-pointer list-none py-5 min-h-[56px] font-serif text-xl text-jj-black [&::-webkit-details-marker]:hidden">
                      {item.title}
                      <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-jj-black/15 text-xl text-jj-black leading-none transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="pb-6">{item.body}</div>
                  </details>
                ))}
              </div>

            </div>
          </div>

          {isScalpDetoxMask && (
            <div className="mt-16 border-t border-jj-black/10 pt-12 md:mt-20 md:pt-16">
              <div className="mx-auto max-w-4xl space-y-10">
                <section aria-labelledby="scalp-mask-for">
                  <h2 id="scalp-mask-for" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Who Is JJ Haircare Scalp Detox Mask For?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    This scalp mask for product build-up may suit people experiencing residue, dry scalp, itchiness or flakiness. It is presented as suitable for all hair types, and the existing product information says it is safe for colour-treated hair. If you are looking for a scalp detox mask in Kenya, use it as directed as part of your hair-care routine.
                  </p>
                </section>

                <section aria-labelledby="scalp-mask-why">
                  <h2 id="scalp-mask-why" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Why Use a Scalp Detox Mask?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    Styling creams, gels and oils can leave residue on the hair and scalp over time. Regular cleansing helps remove product build-up as part of a hair-care routine. A scalp cleansing mask can be one option for that step; it does not treat scalp diseases or medical conditions. For more routine guidance, read                     Our{" "}
                    <Link href="/journal/natural-haircare-kenya" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      guide to natural haircare in Kenya
                    </Link>
                    .
                  </p>
                </section>

                <section aria-labelledby="scalp-mask-ingredients">
                  <h2 id="scalp-mask-ingredients" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Featured Ingredients
                  </h2>
                  <p className="mb-5 text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    The mask features five ingredients with common cosmetic uses. Those uses describe ingredient roles generally, not guaranteed results from this formula.
                  </p>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Qasil</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">Included as a cleansing ingredient in the mask.</dd>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Flaxseed</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">Commonly used in hair cosmetics for a conditioning feel and slip.</dd>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Honey</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">Often used as a humectant to help attract and retain moisture.</dd>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Rice protein</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">Used in hair-care formulas for conditioning and film-forming properties.</dd>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Vitamin B5</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">Commonly used as a conditioning and moisture-supporting ingredient.</dd>
                    </div>
                  </dl>
                  <p className="mt-5 leading-relaxed text-jj-charcoal/80">
                    These are general cosmetic roles; the complete ingredient list is printed on the product tube. See our{" "}
                    <Link href="/journal/herbal-haircare-nairobi" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      herbal ingredient guide
                    </Link>{" "}
                    for more about ingredients used across the range.
                  </p>
                </section>

                <section aria-labelledby="scalp-mask-routine">
                  <h2 id="scalp-mask-routine" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How to Include the Scalp Detox Mask in Your Hair-Care Routine
                  </h2>
                  <ol className="space-y-3 text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    {product.howToUse.split("\n").filter(Boolean).map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-jj-black/30 font-mono text-xs text-jj-black">
                          {i + 1}
                        </span>
                        <span>{step.replace(/^\s*\d+[.)]\s*/, "")}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 leading-relaxed text-jj-charcoal/80">
                    After rinsing, continue with your usual routine. You can explore related options such as{" "}
                    <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Hair Mist
                    </Link>{" "}
                    or{" "}
                    <Link href="/products/moringa-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Moringa Hair Butter
                    </Link>
                    .
                  </p>
                </section>

                <section aria-labelledby="scalp-mask-faq">
                  <h2 id="scalp-mask-faq" className="mb-6 font-serif text-3xl text-jj-black md:text-4xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-jj-black/10 border-y border-jj-black/10">
                    {SCALP_MASK_FAQS.map(({ question, answer }) => (
                      <details key={question} className="group">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                          {question}
                          <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">{answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {isHerbalHairOil && (
            <div className="mt-16 border-t border-jj-black/10 pt-12 md:mt-20 md:pt-16">
              <div className="mx-auto max-w-4xl space-y-10">
                <section aria-labelledby="herbal-oil-for">
                  <h2 id="herbal-oil-for" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Who Is JJ Haircare Herbal Hair Oil For?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    JJ Haircare Herbal Hair Oil is a natural hair oil for natural, curly and coily hair, including textures from 3A to 4C. It is intended for people looking to nourish their hair, care for their scalp and help reduce breakage. Product guidance notes that it may suit low-porosity hair seeking lightweight moisture and high-porosity hair looking for strengthening support. Read our{" "}
                    <Link href="/journal/hair-porosity" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      hair porosity guide
                    </Link>{" "}
                    if you are unsure which description fits your hair.
                  </p>
                </section>

                <section aria-labelledby="herbal-oil-benefits">
                  <h2 id="herbal-oil-benefits" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How Does Herbal Hair Oil Help Your Hair?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    Hair oil can lubricate strands, reduce friction and help limit moisture loss. It does not add water, so it cannot replace a water-based moisturiser. If your hair needs hydration, use a water-based step such as{" "}
                    <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Hair Mist
                    </Link>{" "}
                    before applying oil. Learn more in our{" "}
                    <Link href="/journal/oil-and-moisture" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      guide to hair oil and moisture
                    </Link>
                    .
                  </p>
                </section>

                <section aria-labelledby="herbal-oil-how-to-use">
                  <h2 id="herbal-oil-how-to-use" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How to Use JJ Haircare Herbal Hair Oil
                  </h2>
                  <ol className="space-y-3 text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    {product.howToUse.split("\n").filter(Boolean).map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-jj-black/30 font-mono text-xs text-jj-black">
                          {i + 1}
                        </span>
                        <span>{step.replace(/^\s*\d+[.)]\s*/, "")}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                <section aria-labelledby="herbal-oil-faq">
                  <h2 id="herbal-oil-faq" className="mb-6 font-serif text-3xl text-jj-black md:text-4xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-jj-black/10 border-y border-jj-black/10">
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        Is herbal hair oil suitable for natural 4C hair?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Yes. It is described for natural, curly and coily hair, including textures from 3A to 4C. Start with a small amount and adjust to your hair.</p>
                    </details>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        Can I use herbal hair oil on low-porosity hair?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">The product guidance notes it may suit low-porosity hair that needs lightweight moisture. Begin with a small amount and see how your hair responds.</p>
                    </details>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        Does hair oil moisturise dry hair?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Oil does not add water or replace a water-based moisturiser. It can lubricate strands, reduce friction and help limit moisture loss. See our <Link href="/journal/oil-and-moisture" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">hair oil and moisture guide</Link>.</p>
                    </details>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        Can I apply hair oil directly to my scalp?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Yes. The product directions say to apply it to your scalp and hair. Use a small amount and gently massage your scalp.</p>
                    </details>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        How much hair oil should I use?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">Start with a small amount, then adjust it to your hair’s length and thickness. The product directions do not specify a fixed amount or frequency.</p>
                    </details>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                        What oils are included in JJ Haircare Herbal Hair Oil?
                        <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">The product information lists coconut, sunflower and castor oils. Check the ingredient list printed on the bottle for the complete formula.</p>
                    </details>
                  </div>
                </section>
              </div>
            </div>
          )}

          {product.slug === "hibiscus-hair-butter" && (
            <div className="mt-16 border-t border-jj-black/10 pt-12 md:mt-20 md:pt-16">
              <div className="mx-auto max-w-4xl space-y-10">
                <section aria-labelledby="hibiscus-for">
                  <h2 id="hibiscus-for" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Who is JJ Haircare Hibiscus Hair Butter for?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    It suits natural hair textures from 3A to 4C, especially dry, damaged or colour-treated hair. It may be a good fit for thick, high-porosity hair that needs richer, longer-lasting moisture.
                  </p>
                </section>

                <section aria-labelledby="hibiscus-benefits">
                  <h2 id="hibiscus-benefits" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How does Hibiscus Hair Butter help dry natural hair?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    The formula includes hibiscus extract, shea butter, aloe vera and natural oils. JJ Haircare highlights hibiscus for its amino acids and antioxidants. The finished butter is designed to help maintain moisture, add natural shine and reduce breakage. Refer to the jar for the full ingredient list.
                  </p>
                </section>

                <section aria-labelledby="hibiscus-how-to-use">
                  <h2 id="hibiscus-how-to-use" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How to use Hibiscus Hair Butter
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    Warm a small amount between your palms and work it through your hair, focusing on the lengths and ends. A little goes a long way. In a routine, use a water-based step such as{" "}
                    <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Hair Mist
                    </Link>{" "}
                    first, then apply the butter where you want richer conditioning, such as dry ends.
                  </p>
                </section>
              </div>
            </div>
          )}

          {isMoringaHairButter && (
            <div className="mt-16 border-t border-jj-black/10 pt-12 md:mt-20 md:pt-16">
              <div className="mx-auto max-w-4xl space-y-10">
                <section aria-labelledby="moringa-for">
                  <h2 id="moringa-for" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Who Is JJ Haircare Moringa Hair Butter For?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    It is suited to natural, curly and coily hair from 3A to 4C, particularly fine-to-medium strands that need conditioning and moisture without heavy buildup. It can also be used for protective styling and twist-outs. Our{" "}
                    <Link href="/journal/hair-porosity" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      hair porosity guide
                    </Link>{" "}
                    offers more context on choosing products for your hair.
                  </p>
                </section>

                <section aria-labelledby="moringa-benefits">
                  <h2 id="moringa-benefits" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How Does Moringa Hair Butter Help Dry Hair?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    Hair butter can condition the hair, helping it feel softer and easier to manage when it feels dry. Its emollient layer can also help reduce moisture loss, but butter does not add water or replace a water-based moisturiser. For a layered routine, try{" "}
                    <Link href="/products/hair-mist" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Hair Mist
                    </Link>{" "}
                    before the butter. Read our{" "}
                    <Link href="/journal/oil-and-moisture" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      guide to hair oil and moisture
                    </Link>{" "}
                    for more routine context, or explore{" "}
                    <Link href="/products/herbal-hair-oil" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      JJ Haircare Herbal Hair Oil
                    </Link>{" "}
                    as a separate oil-based step.
                  </p>
                </section>

                <section aria-labelledby="moringa-how-to-use">
                  <h2 id="moringa-how-to-use" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How to Use Moringa Hair Butter
                  </h2>
                  <ol className="space-y-3 text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    {product.howToUse.split("\n").filter(Boolean).map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-jj-black/30 font-mono text-xs text-jj-black">
                          {i + 1}
                        </span>
                        <span>{step.replace(/^\s*\d+[.)]\s*/, "")}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 leading-relaxed text-jj-charcoal/80">
                    A small amount is a good starting point. Adjust it according to your hair length, thickness and styling needs.
                  </p>
                </section>

                <section aria-labelledby="moringa-ingredients">
                  <h2 id="moringa-ingredients" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Featured Ingredients
                  </h2>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Moringa oil</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">An emollient oil commonly used in hair cosmetics to condition and soften hair.</dd>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <dt className="font-serif text-xl text-jj-black">Shea butter</dt>
                      <dd className="mt-2 leading-relaxed text-jj-charcoal/80">An emollient ingredient used to condition hair and help reduce moisture loss.</dd>
                    </div>
                  </dl>
                  <p className="mt-5 leading-relaxed text-jj-charcoal/80">
                    These are featured ingredients, not the complete ingredient list. The full list is printed on the jar.
                  </p>
                </section>

                <section aria-labelledby="moringa-faq">
                  <h2 id="moringa-faq" className="mb-6 font-serif text-3xl text-jj-black md:text-4xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-jj-black/10 border-y border-jj-black/10">
                    {MORINGA_HAIR_BUTTER_FAQS.map(({ question, answer }) => (
                      <details key={question} className="group">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                          {question}
                          <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">{answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {isHairMist && (
            <div className="mt-16 border-t border-jj-black/10 pt-12 md:mt-20 md:pt-16">
              <div className="mx-auto max-w-4xl space-y-10">
                <section aria-labelledby="hair-mist-what">
                  <h2 id="hair-mist-what" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    What Does a Hair Mist Do?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    A hair mist is a lightweight spray you can use to refresh hair between wash days. Unlike an oil or butter, it is made to mist through the hair rather than leave a richer coating. It can help refresh curls and coils, improve the appearance of shine and manage frizz without the feel of a heavy cream or butter. Read our{" "}
                    <Link href="/journal/oil-and-moisture" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      guide to hair oil and moisture
                    </Link>{" "}
                    for more on how these product types differ.
                  </p>
                </section>

                <section aria-labelledby="hair-mist-for">
                  <h2 id="hair-mist-for" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Who Is JJ Haircare Hair Mist For?
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    Hair Mist is intended for all hair types, especially curly and coily hair from 3A to 4C. Its lightweight spray format is useful for refreshing hair between wash days, refreshing curls, managing frizz and adding shine, particularly if you prefer a mist to a heavier cream or butter. Our{" "}
                    <Link href="/journal/hair-porosity" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">
                      Hair Porosity Guide
                    </Link>{" "}
                    offers more context on understanding your hair&apos;s needs.
                  </p>
                </section>

                <section aria-labelledby="hair-mist-how-to-use">
                  <h2 id="hair-mist-how-to-use" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    How to Use Hair Mist in Your Hair-Care Routine
                  </h2>
                  <ol className="space-y-3 text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    {product.howToUse.split("\n").filter(Boolean).map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-jj-black/30 font-mono text-xs text-jj-black">
                          {i + 1}
                        </span>
                        <span>{step.replace(/^\s*\d+[.)]\s*/, "")}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 leading-relaxed text-jj-charcoal/80">
                    Use it between wash days or to refresh curls in the morning. If layering products, apply Hair Mist before a hair butter. Start with an even, light mist and adjust the amount to what your hair needs.
                  </p>
                </section>

                <section aria-labelledby="hair-mist-comparison">
                  <h2 id="hair-mist-comparison" className="mb-5 font-serif text-3xl text-jj-black md:text-4xl">
                    Hair Mist vs Hair Oil vs Hair Butter
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <h3 className="font-serif text-xl text-jj-black">Hair Mist</h3>
                      <p className="mt-2 leading-relaxed text-jj-charcoal/80">A lightweight spray for refreshing hair, curls and coils between wash days.</p>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <h3 className="font-serif text-xl text-jj-black">
                        <Link href="/products/herbal-hair-oil" className="underline underline-offset-4 hover:text-jj-forest">Herbal Hair Oil</Link>
                      </h3>
                      <p className="mt-2 leading-relaxed text-jj-charcoal/80">An oil-based conditioning step that can help lubricate strands and reduce moisture loss.</p>
                    </div>
                    <div className="rounded-2xl border border-jj-black/10 bg-white/60 p-5">
                      <h3 className="font-serif text-xl text-jj-black">Hair Butter</h3>
                      <p className="mt-2 leading-relaxed text-jj-charcoal/80">
                        A richer conditioning step for softness that can help reduce moisture loss. Explore{" "}
                        <Link href="/products/hibiscus-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">Hibiscus Hair Butter</Link>{" "}
                        or{" "}
                        <Link href="/products/moringa-hair-butter" className="font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive">Moringa Hair Butter</Link>.
                      </p>
                    </div>
                  </div>
                </section>

                <section aria-labelledby="hair-mist-ingredients">
                  <h2 id="hair-mist-ingredients" className="mb-3 font-serif text-3xl text-jj-black md:text-4xl">
                    Featured Ingredients
                  </h2>
                  <p className="text-base leading-8 text-jj-charcoal/80 md:text-lg">
                    The lightweight formula features floral waters, aloe vera juice and natural oils. Floral waters and aloe vera juice are commonly used in lightweight, water-based hair-care products, while natural oils are used as emollients to condition and soften. These are general cosmetic roles, not guaranteed results; the full ingredient list is printed on the bottle.
                  </p>
                </section>

                <section aria-labelledby="hair-mist-faq">
                  <h2 id="hair-mist-faq" className="mb-6 font-serif text-3xl text-jj-black md:text-4xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-jj-black/10 border-y border-jj-black/10">
                    {HAIR_MIST_FAQS.map(({ question, answer }) => (
                      <details key={question} className="group">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-jj-black transition-colors hover:text-jj-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest [&::-webkit-details-marker]:hidden">
                          {question}
                          <ChevronDown className="h-5 w-5 shrink-0 text-jj-gold transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="pb-5 pr-8 leading-relaxed text-jj-charcoal/80">{answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* Bundle Section */}
          <div className="mt-16 border-t border-jj-black/10 pt-14 md:mt-32 md:pt-24">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl md:text-5xl text-jj-black mb-4">Complete Your <span className="text-jj-nude">Routine</span></h2>
              <p className="text-jj-charcoal/70">Buy these three together and save {Math.round(BUNDLE_DISCOUNT * 100)}%.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {routine.map((related) => (
                related && <ProductCard key={related.slug} product={related} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              ))}
            </div>

            {/* Bundle price + CTA */}
            <div className="mt-10 rounded-[1.75rem] border border-jj-black/10 bg-white/70 p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <p className="text-sm text-jj-charcoal/60 mb-1">Bundle of {routine.length} products</p>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                    <span className="font-serif text-3xl md:text-4xl text-jj-black">{bundlePrice.toLocaleString()} KES</span>
                    <span className="text-jj-charcoal/50 line-through">{individualTotal.toLocaleString()} KES</span>
                    <span className="rounded-full bg-jj-gold/20 text-jj-gold px-3 py-1 text-xs font-bold">Save {savings.toLocaleString()} KES</span>
                  </div>
                </div>
                <a
                  href={whatsappOrderUrl(bundleMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-jj-black hover:bg-jj-olive text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-300 shadow-lg shrink-0"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Order the routine
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />

      {/* Sticky order bar (mobile only) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-jj-black/10 bg-white/95 backdrop-blur px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-3 max-w-3xl mx-auto">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-jj-black truncate">{product.name.replace("JJ Haircare ", "")}</p>
            <p className="text-xs text-jj-charcoal/70">{product.price ?? "Message us for price"}</p>
          </div>
          <a
            href={whatsappOrderUrl(`Hi JJ Haircare, I'd like to order the ${product.name.replace("JJ Haircare ", "")}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-jj-black px-6 py-3 text-sm font-medium text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Order
          </a>
        </div>
      </div>
    </main>
  );
}
