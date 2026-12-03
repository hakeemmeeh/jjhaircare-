import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

const productGuides = [
  {
    slug: "herbal-hair-oil",
    title: "Herbal Hair Oil",
    description:
      "A product for oiling the scalp and strands. The product page lists its ingredients and directions for use.",
  },
  {
    slug: "scalp-detox-mask",
    title: "Scalp Detox Mask",
    description:
      "For a scalp-care step when you have product build-up. Its directions say to leave it on for 20-30 minutes, rinse thoroughly, and use 1-2 times a week.",
  },
  {
    slug: "hibiscus-hair-butter",
    title: "Hibiscus Hair Butter",
    description:
      "A richer butter for dry hair, including thick, high-porosity hair. The directions focus on applying it through the lengths and ends.",
  },
  {
    slug: "moringa-hair-butter",
    title: "Moringa Hair Butter",
    description:
      "A butter for natural curls and coils, including fine-to-medium strands and protective styles. See the product page for full directions.",
  },
  {
    slug: "hair-mist",
    title: "Hair Mist",
    description:
      "A lightweight refresh for damp or dry hair between wash days. Follow the bottle directions and reapply when your hair needs a refresh.",
  },
];

export default function ProductGrid() {
  return (
    <section className="px-6 md:px-12 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 border-b border-jj-black/10 pb-8">
          <h1 className="text-4xl md:text-6xl font-serif text-jj-black mb-3">Natural Hair Care Products in Nairobi, Kenya</h1>
          <p className="font-sans text-jj-black/60 md:text-lg max-w-xl">
            Natural hair care from Nairobi. Compare five products for different steps in your routine, then follow the directions on each product page.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
              <ProductCard product={product} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            </div>
          ))}
        </div>

        <section
          aria-labelledby="product-guide-heading"
          className="mx-auto mt-20 max-w-6xl border-t border-jj-black/10 pt-12"
        >
          <div className="mb-8 max-w-3xl">
            <p className="eyebrow mb-3">A simple routine guide</p>
            <h2
              id="product-guide-heading"
              className="mb-4 font-serif text-3xl text-jj-black md:text-4xl"
            >
              Which product fits your routine?
            </h2>
            <p className="text-jj-charcoal/75 leading-relaxed">
              Choose by the step you want to add. You do not need to use every product at once; check each page for ingredients, suitable hair types, and directions.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productGuides.map((guide) => (
              <li
                key={guide.slug}
                className="rounded-2xl border border-jj-black/10 bg-white/70 p-6"
              >
                <h3 className="mb-3 font-serif text-xl text-jj-black">
                  <Link
                    href={`/products/${guide.slug}`}
                    className="underline decoration-jj-gold/50 underline-offset-4 hover:text-jj-olive"
                  >
                    {guide.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-jj-charcoal/75">
                  {guide.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
