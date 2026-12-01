
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function JournalFull() {
  return (
    <section className="py-16 md:py-32 bg-gradient-nude relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="text-center mb-12 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-jj-nude" />
            <p className="text-jj-nude text-sm uppercase tracking-wider font-medium">Our Story</p>
            <div className="h-[1px] w-12 bg-jj-nude" />
          </div>
          
          <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl text-jj-black leading-tight mb-8 md:mb-12">
            The Story Behind <br className="hidden md:block" />
            <span className="text-jj-olive">JJ Haircare</span>
          </h1>
          
          <div className="max-w-3xl mx-auto aspect-[1672/941] relative rounded-sm overflow-hidden border border-jj-gold/30 shadow-lg mb-16">
            <Image
              src="/images/about-banner-v3.jpg" 
              alt="The JJ Haircare collection" 
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto max-w-3xl text-lg md:text-2xl text-jj-charcoal/80 font-light leading-relaxed space-y-6 md:space-y-8"
        >
          <p className="first-letter:font-serif first-letter:text-7xl first-letter:font-bold first-letter:text-jj-black first-letter:float-left first-letter:mr-4 first-letter:mt-2">
            Long before the bottles and jars you see today, JJ Haircare was just a collection of raw shea butter, pure oils, and a deep desire for something better.
          </p>
          <p>
            It started with frustration. Walking down store aisles, looking at shelves filled with products that promised moisture but delivered nothing but buildup and breakage. The ingredients lists were full of words we couldn&apos;t pronounce—sulfates, silicones, parabens—things that stripped our natural hair of its life and vitality.
          </p>
          
          <h2 className="font-serif text-3xl md:text-5xl text-jj-black mt-12 md:mt-20 mb-6 md:mb-8">Taking Matters into Our Own Hands</h2>
          
          <p>
            We realized that if we wanted products that actually nourished our coils, curls, and locs, we had to make them ourselves. We started sourcing ethical, unrefined shea butter from Ghana, cold-pressed Jamaican Black Castor oil, and pure essential oils.
          </p>
          <p>
            Our founder&apos;s kitchen became a laboratory. There were late nights spent melting butter, whisking oils, and testing ratios to find the perfect balance. We weren&apos;t just making hair care; we were crafting food for our crowns.
          </p>

          <blockquote className="my-16 py-8 border-y border-jj-gold/20 text-center px-4 md:px-12">
            <span className="block font-serif text-3xl md:text-4xl text-jj-black leading-tight">
              &ldquo;We weren&apos;t just making hair care; we were crafting food for our crowns.&rdquo;
            </span>
          </blockquote>

          <h2 className="font-serif text-3xl md:text-5xl text-jj-black mt-12 md:mt-20 mb-6 md:mb-8">From Friends and Family to the World</h2>
          
          <p>
            At first, the products were just for personal use. But soon, friends started noticing the difference. Hair that had been dry for years was suddenly thriving. Breakage stopped. Shine returned. We started giving away small mason jars of our handcrafted hair butter. Word spread, and soon, those friends were asking for more, and bringing their friends along with them.
          </p>
          <p>
            That was the moment JJ Haircare was truly born. We realized that our community was starving for authentic, luxurious, natural care. We scaled up our operations, moving out of the kitchen, but we never compromised on the process. To this day, our formulations are crafted with that exact same intention and purity.
          </p>
          
          <div className="pt-16 text-center">
            <div className="w-12 h-[1px] bg-jj-black/20 mx-auto mb-8" />
            <p className="font-serif text-2xl text-jj-black">
              Welcome to JJ Haircare. Where nature meets beauty.
            </p>
          </div>
        </div>

        <section aria-labelledby="journal-guides-heading" className="mx-auto mt-20 max-w-3xl border-t border-jj-gold/20 pt-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-jj-nude">From our Journal</p>
          <h2 id="journal-guides-heading" className="mb-6 font-serif text-3xl text-jj-black md:text-4xl">
            Practical hair care notes
          </h2>
          <Link
            href="/journal/oil-and-moisture"
            className="group flex flex-col gap-5 rounded-2xl border border-jj-black/10 bg-white/50 p-6 transition-colors hover:border-jj-gold/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-forest sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block font-serif text-2xl text-jj-black">Does Hair Oil Moisturise Hair?</span>
              <span className="mt-2 block text-base leading-relaxed text-jj-charcoal/75">
                A practical guide to the difference between oil and hydration, inspired by our social video.
              </span>
            </span>
            <span className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-jj-forest">
              Read the guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </div>
    </section>
  );
}
