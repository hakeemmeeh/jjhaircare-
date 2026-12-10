import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductGrid() {
  return (
    <section className="px-6 md:px-12 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 border-b border-jj-black/10 pb-8">
          <h1 className="text-4xl md:text-6xl font-serif text-jj-black mb-3">Natural Hair Care Products in Nairobi, Kenya</h1>
          <p className="font-sans text-jj-black/60 md:text-lg max-w-xl">
            Discover natural haircare products designed to nourish, moisturise and care for your hair. Explore our herbal hair oil, scalp detox mask, hibiscus and moringa hair butters, and refreshing hair mist. Find the right products for your haircare routine.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
              <ProductCard
                product={product}
                linkText={product.slug === "hibiscus-hair-butter" ? product.name : undefined}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
