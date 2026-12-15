import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

const COLLECTION_DESCRIPTIONS: Record<string, string> = {
  "herbal-hair-oil":
    "A 100% natural herbal oil to nourish and strengthen hair and help reduce breakage.",
  "scalp-detox-mask":
    "A scalp mask with Qasil, flaxseed, honey, rice protein and vitamin B5 to cleanse build-up.",
  "hibiscus-hair-butter":
    "A hibiscus butter with shea butter and aloe vera, intended for dry or damaged hair.",
  "moringa-hair-butter":
    "A moringa butter for natural, curly and coily hair (3A–4C), especially fine-to-medium strands.",
  "hair-mist":
    "A lightweight mist to refresh hair between wash days and help tame frizz.",
};

export default function ProductGrid() {
  return (
    <section className="px-6 md:px-12 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 border-b border-jj-black/10 pb-8">
          <h1 className="text-4xl md:text-6xl font-serif text-jj-black mb-3">Natural Hair Care Products in Nairobi, Kenya</h1>
          <p className="font-sans text-jj-black/60 md:text-lg max-w-xl">
            Discover natural haircare products designed to nourish, moisturise and care for your hair. Explore our herbal hair oil, scalp detox mask, hibiscus and moringa hair butters, and refreshing hair mist. Find the right products for your haircare routine.
          </p>
          <div className="mt-4 space-y-2 text-sm text-jj-black/65">
            <p>
              For help fitting products into a routine, read our{" "}
              <Link
                href="/journal/how-to-moisturize-natural-hair"
                className="underline underline-offset-4 hover:text-jj-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest"
              >
                How to Moisturize Natural Hair guide
              </Link>
              .
            </p>
            <p>
              Delivery is by rider in Nairobi and parcel to other towns; cost and timing are confirmed before payment.{" "}
              <Link
                href="/shipping"
                className="underline underline-offset-4 hover:text-jj-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest"
              >
                See delivery details
              </Link>
              .
            </p>
          </div>
        </div>

        <h2 className="mb-6 font-serif text-3xl text-jj-black">Choose a product</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
              <ProductCard
                product={product}
                linkText={product.slug === "hibiscus-hair-butter" ? product.name : undefined}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                variant="collection"
                collectionDescription={COLLECTION_DESCRIPTIONS[product.slug]}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
