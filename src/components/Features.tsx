"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const ingredients = [
  {
    name: "Hibiscus",
    text: "Our Hibiscus Hair Butter has shea butter and aloe vera.",
    href: "/products/hibiscus-hair-butter",
    product: "Hibiscus Hair Butter",
    image: "/images/hibiscus-hair-butter-ad.webp",
  },
  {
    name: "Moringa",
    text: "Our Moringa Hair Butter is also rich and creamy.",
    href: "/products/moringa-hair-butter",
    product: "Moringa Hair Butter",
    image: "/images/moringa-hair-butter-ad.webp",
  },
  {
    name: "Qasil & flaxseed",
    text: "Our Scalp Detox Mask features Qasil, flaxseed, honey, rice protein and vitamin B5.",
    href: "/products/scalp-detox-mask",
    product: "Scalp Detox Mask",
    image: "/images/scalp-detox-studio.png",
  },
  {
    name: "Herbal oils",
    text: "Our Herbal Hair Oil blends natural oils for the scalp and hair.",
    href: "/products/herbal-hair-oil",
    product: "Herbal Hair Oil",
    image: "/images/herbal-hair-oil-marble.png",
  },
];

/** Home: what goes into the products, each card linking to the product it is in. */
export default function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="ingredients-heading" className="bg-jj-forest px-6 md:px-12 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="eyebrow mb-4">The JJ Haircare difference</p>
          <h2 id="ingredients-heading" className="font-serif text-3xl md:text-5xl text-jj-paper leading-[1.1] mb-5 text-balance">
            Plant-based, and you can <span className="text-jj-gold">name every one.</span>
          </h2>
          <p className="text-jj-paper/70 text-lg font-light leading-relaxed max-w-xl">
            We use natural ingredients in each product. For example, the cards below show what goes into them.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ingredients.map(({ name, text, href, product, image }, index) => (
            <motion.li
              key={name}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
            >
              <Link
                href={href}
                className="group flex h-full flex-col gap-5 rounded-2xl bg-jj-forest-soft p-6 md:p-7 ring-1 ring-jj-paper/10 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.6)] hover:-translate-y-2 hover:ring-jj-accent/50 hover:shadow-[0_40px_70px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 ease-out motion-reduce:transform-none"
              >
                <span className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-jj-accent/50 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_10px_24px_-8px_rgba(196,148,61,0.6)]">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="font-serif text-2xl text-jj-paper">{name}</span>
                  <span className="mt-2 text-sm text-jj-paper/70 font-light leading-relaxed">{text}</span>
                  <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-medium tracking-[0.02em] text-jj-gold">
                    {product}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}