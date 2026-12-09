"use client";

import Link from "next/link";
import { ArrowRight, Droplet, Sparkles, Sprout, Wind, HelpCircle } from "lucide-react";

const goals = [
  {
    title: "Moisture",
    line: "For dry strands that need moisture.",
    product: "Hibiscus Hair Butter",
    href: "/products/hibiscus-hair-butter",
    icon: Droplet,
  },
  {
    title: "Growth & strength",
    line: "For stronger edges and longer hair, without a heavy feel.",
    product: "Herbal Hair Oil",
    href: "/products/herbal-hair-oil",
    icon: Sprout,
  },
  {
    title: "Scalp balance",
    line: "For a clean scalp and less buildup.",
    product: "Scalp Detox Mask",
    href: "/products/scalp-detox-mask",
    icon: Wind,
  },
  {
    title: "Shine & curls",
    line: "For shine and curl shape, with a light finish.",
    product: "Hair Mist",
    href: "/products/hair-mist",
    icon: Sparkles,
  },
];

export default function HairGoals() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12" aria-labelledby="hair-goals-heading">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="eyebrow mb-4">
              Shop by goal
            </p>
            <h2
              id="hair-goals-heading"
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-jj-forest leading-[1.1] text-balance"
            >
              Find what your hair <span className="text-jj-gold">needs today.</span>
            </h2>
          </div>
          <p className="text-jj-charcoal/70 max-w-md text-base md:text-lg font-light leading-relaxed">
            Choose a goal first. Then explore oils, butters, masks and mists for your routine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {goals.map((goal) => {
            const Icon = goal.icon;
            return (
              <Link
                key={goal.title}
                href={goal.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-jj-forest/10 bg-white p-6 shadow-[0_12px_30px_-14px_rgba(24,60,50,0.30)] hover:-translate-y-2 hover:border-jj-accent/50 hover:shadow-[0_40px_70px_-24px_rgba(24,60,50,0.45)] transition-all duration-300 ease-out"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-jj-accent transition-transform duration-300 group-hover:scale-x-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-jj-accent/12 text-jj-gold ring-1 ring-jj-accent/25 transition-all duration-300 group-hover:scale-110 group-hover:bg-jj-forest group-hover:text-jj-paper group-hover:shadow-[0_8px_20px_-6px_rgba(196,148,61,0.5)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold text-jj-forest leading-tight">
                  {goal.title}
                </h3>
                <p className="mt-2 text-sm text-jj-charcoal/70 leading-relaxed">
                  {goal.line}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-jj-forest group-hover:text-jj-gold transition-colors">
                  Shop {goal.product}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Quiz link within Shop by goal */}
        <div className="mt-10 md:mt-14 text-center">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 font-medium text-jj-forest underline underline-offset-4 hover:text-jj-olive transition-colors"
          >
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            Not sure? Take the 4-question hair quiz to find your routine
          </Link>
        </div>
      </div>
    </section>
  );
}
