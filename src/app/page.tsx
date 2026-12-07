import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import OurStory from "@/components/OurStory";
import Features from "@/components/Features";
import HairGoals from "@/components/HairGoals";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import { PRODUCTS } from "@/data/products";
import { SITE_URL, SITE_NAME, HOME_TITLE, HOME_SHARE_DESCRIPTION, OG_IMAGE } from "@/lib/seo";
import DeliveryStrip from "@/components/DeliveryStrip";
import SocialStrip from "@/components/SocialStrip";
import FaqTeaser from "@/components/FaqTeaser";
import RoutineBundle from "@/components/RoutineBundle";

export const metadata = {
  title: { absolute: HOME_TITLE },
  description:
    "Natural hair care made in Nairobi, Kenya: herbal hair oil, hair butters, scalp detox mask and hair mist. Order on WhatsApp or call 0743 600 499.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_KE",
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_SHARE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const productListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "JJ Haircare products",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `${SITE_URL}/products/${p.slug}`,
  })),
};

export default function Home() {
  return (
    <main id="main" className="bg-jj-ivory min-h-screen relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListJsonLd) }} />
      <Navbar />

      {/* 1. Sticky Hero */}
      <div className="md:sticky md:top-0 z-0 md:h-screen md:overflow-hidden">
        <Hero />
      </div>

      {/* 1b. Marquee + Our Story */}
      <div className="relative z-10 overflow-hidden bg-paper">
        <Marquee />
        <OurStory />
      </div>

      {/* 2. Overlapping Features */}
      <div className="relative z-[12] overflow-hidden bg-jj-forest">
        <Features />
      </div>

      {/* 2b. Shop by hair goal — after Features */}
      <div className="relative z-[15] overflow-hidden bg-paper">
        <HairGoals />
      </div>

      {/* 3. Overlapping Products */}
      <div className="relative z-20 bg-paper">
        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden />}>
          <Products />
        </Suspense>
      </div>

      {/* 3a. Hair routine finder */}
      <section
        className="relative z-[21] overflow-hidden bg-paper px-6 py-6 md:px-12 md:py-8"
        aria-labelledby="hair-quiz-heading"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-[1.75rem] bg-jj-forest p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-jj-gold">
              Personalized haircare
            </p>
            <h2 id="hair-quiz-heading" className="font-serif text-3xl leading-tight text-jj-paper md:text-4xl">
              Not sure where to start?
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-jj-paper/80">
              Answer four quick questions and get product suggestions tailored to your hair and routine.
            </p>
          </div>
          <Link
            href="/quiz"
            className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-jj-accent px-7 py-4 text-sm font-medium tracking-wide text-jj-charcoal transition-colors hover:bg-[#d0a24a] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-paper md:w-auto"
          >
            Find my routine
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3b. Bundle */}
      <div className="relative z-[22] overflow-hidden bg-paper">
        <RoutineBundle />
      </div>

      {/* 4. Ordering and delivery */}
      <div className="relative z-[35] overflow-hidden bg-paper">
        <DeliveryStrip />
      </div>

      {/* 5b. Social strip */}
      <div className="relative z-[45] overflow-hidden bg-paper">
        <SocialStrip />
      </div>

      {/* 5c. FAQ teaser */}
      <div className="relative z-[48] overflow-hidden bg-stone">
        <FaqTeaser />
      </div>

      {/* 6. Footer */}
      <div className="relative z-50 overflow-hidden bg-jj-forest">
        <Footer />
      </div>
    </main>
  );
}