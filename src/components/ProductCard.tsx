import Link from "next/link";
import Image from "next/image";
import { Eye, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { whatsappOrderUrl } from "@/data/site-config";

/** Editorial product card with a generous image, clear product details and direct actions. */
export default function ProductCard({
  product,
  sizes = "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
  linkText,
  variant = "standard",
  collectionDescription,
}: {
  product: Pick<Product, "name" | "slug" | "description" | "tagline" | "price" | "image" | "hoverImage" | "imageFit" | "badge">;
  sizes?: string;
  linkText?: string;
  variant?: "standard" | "collection";
  collectionDescription?: string;
}) {
  const fit = product.imageFit ?? "cover";
  const shortName = product.name.replace("JJ Haircare ", "");
  const isCollection = variant === "collection";
  const badge =
    isCollection && product.badge === "Best seller" ? undefined : product.badge;
  const cardDescription = isCollection
    ? collectionDescription ?? product.description
    : product.tagline ?? product.description;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-jj-forest/[0.08] bg-white shadow-[0_16px_40px_-20px_rgba(24,60,50,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-24px_rgba(24,60,50,0.35)]">
      <div className="relative aspect-square overflow-hidden bg-[#F0EEE6]">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${shortName} details`}
          className="absolute inset-0 z-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes={sizes}
            className={`${fit === "contain" ? "object-contain p-4" : "object-cover"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
          />
          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt=""
              fill
              sizes={sizes}
              aria-hidden
              className={`${fit === "contain" ? "object-contain p-4" : "object-cover"} scale-105 opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />
          )}
        </Link>

        {badge && (
          <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-jj-gold shadow-sm">
            {badge}
          </span>
        )}


      </div>

      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <h3 className="min-w-0 font-serif text-lg font-semibold leading-tight text-jj-forest sm:text-xl">
            <Link href={`/products/${product.slug}`} className="hover:underline focus-visible:underline">
              {linkText ?? shortName}
            </Link>
          </h3>
          {product.price && (
            <span className="shrink-0 pt-0.5 font-sans text-sm font-semibold text-jj-gold sm:text-base">
              {product.price}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-jj-charcoal/65">
          {cardDescription}
        </p>

        <div className="mt-5 flex min-h-11 items-center gap-3">
          {!isCollection && (
            <Link
              href={`/products/${product.slug}`}
              aria-label={`View ${shortName} details`}
              title="View product details"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-jj-forest/20 bg-white text-jj-forest shadow-sm transition-colors hover:bg-jj-forest hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <a
            href={whatsappOrderUrl(
              `Hi JJ Haircare, I'd like to order ${shortName}${product.price ? ` (${product.price})` : ""}. Please let me know the delivery options.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${shortName} on WhatsApp`}
            title="Order on WhatsApp"
            className={
              isCollection
                ? "inline-flex h-11 min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#1fb95a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
                : "flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition-colors hover:bg-[#1fb95a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
            }
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {isCollection && <span>Order on WhatsApp</span>}
          </a>
        </div>
      </div>
    </article>
  );
}
