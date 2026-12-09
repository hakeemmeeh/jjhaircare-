import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { whatsappOrderUrl } from "@/data/site-config";

const BUNDLE_DISCOUNT = 0.1; // 10% off the routine

/** The three products that make up the signature routine. */
const ROUTINE_SLUGS = ["herbal-hair-oil", "hibiscus-hair-butter", "hair-mist"];

function priceOf(p?: string): number {
  return p ? Number(p.replace(/[^0-9]/g, "")) || 0 : 0;
}

export default function RoutineBundle() {
  const routine = ROUTINE_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );
  const individualTotal = routine.reduce((sum, p) => sum + priceOf(p.price), 0);
  const bundlePrice = Math.round(individualTotal * (1 - BUNDLE_DISCOUNT));
  const savings = individualTotal - bundlePrice;
  const message =
    `Hi JJ Haircare, I'd like to order the routine bundle:\n` +
    routine.map((p) => `• ${p.name.replace("JJ Haircare ", "")} (${p.price})`).join("\n") +
    `\n\nIndividual total: ${individualTotal.toLocaleString()} KES\nBundle price (save ${Math.round(BUNDLE_DISCOUNT * 100)}%): ${bundlePrice.toLocaleString()} KES`;

  return (
    <section className="py-20 md:py-28 px-6 md:px-12" aria-labelledby="routine-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <p className="eyebrow mb-4">The signature routine</p>
          <h2 id="routine-heading" className="font-serif text-4xl md:text-5xl lg:text-6xl text-jj-forest leading-[1.1] mb-5 text-balance">
            Complete your <span className="text-jj-gold">routine.</span>
          </h2>
          <p className="text-jj-charcoal/70 max-w-xl mx-auto text-lg font-light leading-relaxed">
            Use oil, butter and mist in three steps. Together, they add moisture, strength and shine. Plus, save {Math.round(BUNDLE_DISCOUNT * 100)}% when you buy all three.
          </p>
        </div>

        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2 text-center">
          {routine.map((p, index) => (
            <span key={p.slug} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true" className="text-jj-gold">+</span>}
              <Link
                href={`/products/${p.slug}`}
                className="min-h-11 rounded-full border border-jj-forest/15 bg-white/70 px-4 py-2 text-sm font-medium text-jj-forest underline-offset-4 hover:underline"
              >
                {p.name.replace("JJ Haircare ", "")}
              </Link>
            </span>
          ))}
        </div>

        <div className="mt-10 rounded-[1.5rem] border border-jj-forest/10 bg-stone p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-sm text-jj-charcoal/60 mb-2 tracking-[0.04em]">Bundle of {routine.length} products</p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <span className="font-serif text-3xl md:text-4xl text-jj-forest">{bundlePrice.toLocaleString()} KES</span>
                <span className="text-jj-charcoal/45 line-through">{individualTotal.toLocaleString()} KES</span>
                <span className="rounded-full bg-jj-accent text-jj-charcoal px-3 py-1 text-xs font-bold">Save {savings.toLocaleString()} KES</span>
              </div>
            </div>
            <a
              href={whatsappOrderUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-jj-forest hover:bg-jj-forest-soft text-jj-paper font-medium px-8 py-4 text-sm tracking-[0.08em] transition-colors duration-300 shadow-lg shrink-0"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Order the routine
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
