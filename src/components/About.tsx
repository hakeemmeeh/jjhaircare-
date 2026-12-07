import Image from "next/image";
import Link from "next/link";
import { Leaf, Sparkles, Heart } from "lucide-react";

const pillars = [
  { icon: Leaf, title: "100% Natural", description: "Only clean, plant-based ingredients. Nothing artificial, ever." },
  { icon: Sparkles, title: "Handcrafted", description: "Small-batch formulations for maximum potency and freshness." },
  { icon: Heart, title: "Cruelty-Free", description: "Never tested on animals. Always kind to the planet." },
];

const rows = [
  {
    eyebrow: "Rooted in nature",
    title: "Simple, plant-based ingredients",
    text: "Hibiscus, moringa, Qasil, honey, flaxseed and herbal oils — our formulas start with ingredients chosen to nourish your scalp and strands without the fuss.",
    image: "/images/hibiscus-hair-butter-v2.jpg",
    alt: "Hibiscus Hair Butter with fresh hibiscus flower",
    aspect: "aspect-[3/2]",
    position: "object-center",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-jj-ivory via-jj-forest/[0.04] to-jj-ivory pt-28 pb-14 md:pt-36 md:pb-20"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-jj-black mb-8 leading-tight">
            About JJ Haircare: <br />
            <span className="text-jj-olive">Natural Hair Care Made in Nairobi</span>
          </h1>
          <p className="text-lg md:text-xl text-jj-charcoal/80 font-light leading-relaxed">
            JJ Haircare is a Nairobi-based natural hair care brand with a collection of herbal oil, a scalp detox mask, two hair butters, and a hair mist. We make products for natural hair and share the story of the three founders behind the brand.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4 md:gap-6 mb-14 md:mb-28">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-3xl border border-jj-forest/10 bg-jj-forest/[0.06] p-8 text-center shadow-sm">
              <Icon className="mx-auto mb-4 h-8 w-8 text-jj-gold" />
              <h2 className="font-serif text-xl text-jj-black mb-2">{title}</h2>
              <p className="text-sm text-jj-charcoal/80 font-light leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <section
          aria-labelledby="our-beginnings-heading"
          className="mx-auto mb-14 max-w-4xl rounded-3xl border border-jj-forest/10 bg-jj-forest/[0.05] p-8 md:mb-28 md:p-12"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-jj-gold">
            Our beginnings
          </p>
          <h2
            id="our-beginnings-heading"
            className="mb-6 font-serif text-3xl leading-tight text-jj-black md:text-5xl"
          >
            From a Nairobi kitchen to JJ Haircare
          </h2>
          <div className="space-y-6 text-lg font-light leading-relaxed text-jj-charcoal/80">
            <p>
              Long before JJ Haircare had bottles and jars, the three of us
              were looking for a simpler, more personal way to care for our
              curls, coils, and locs. We wanted to understand the ingredients
              in the products we used and create care that felt right for our
              routines. So we started with raw shea butter, natural oils, and
              a willingness to experiment.
            </p>
            <p>
              Our kitchen became a workbench. There were late evenings melting
              butters, blending oils, and adjusting ratios as we learned what
              worked for our routines. At first, every batch was for personal
              use. We were making care for our own crowns, one experiment at a
              time.
            </p>
            <blockquote className="border-y border-jj-gold/20 px-4 py-6 text-center font-serif text-2xl leading-snug text-jj-black md:px-8 md:text-3xl">
              “We weren’t just making hair care; we were crafting food for our
              crowns.”
            </blockquote>
            <p>
              We began sharing small jars with friends and family. When they
              started asking for more, a personal project began to grow into
              JJ Haircare, a Nairobi-based brand shaped by the people around
              us.
            </p>
            <p>
              Today, that journey is reflected in our collection: herbal hair
              oil, a scalp detox mask, hibiscus and moringa hair butters, and
              hair mist. The brand has grown beyond that first kitchen, but
              the story still starts with the same idea: making natural hair
              care for the routines and textures we know.
            </p>
            <div className="border-t border-jj-gold/20 pt-8 text-center">
              <p className="font-serif text-2xl leading-snug text-jj-black md:text-3xl">
                Welcome to JJ Haircare. Where nature meets beauty.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto space-y-14 md:space-y-28">
          {rows.map((row, i) => (
            <div
              key={row.title}
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
            >
              <div
                className={`relative ${row.aspect} overflow-hidden rounded-3xl shadow-xl ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={row.image}
                  alt={row.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`object-cover ${row.position}`}
                />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="font-mono text-xs uppercase tracking-widest text-jj-gold mb-4">{row.eyebrow}</p>
                <h2 className="font-serif text-3xl md:text-4xl text-jj-black leading-tight mb-5">{row.title}</h2>
                <p className="text-lg text-jj-charcoal/80 font-light leading-relaxed">{row.text}</p>
              </div>
            </div>
          ))}

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="relative aspect-[1672/941] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/about-banner-v3.jpg"
                alt="The complete JJ Haircare collection"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-jj-gold mb-4">The collection</p>
              <h2 className="font-serif text-3xl md:text-4xl text-jj-black leading-tight mb-5">Complete haircare, nourish to grow</h2>
              <p className="text-lg text-jj-charcoal/80 font-light leading-relaxed mb-8">
                Five products, one routine: a herbal oil, a scalp detox mask, hibiscus and moringa butters, and a hair mist. Order any of them straight on WhatsApp.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-jj-black text-white text-sm font-medium uppercase tracking-wider px-8 py-4 min-h-[52px] hover:bg-jj-olive transition-colors"
              >
                Shop the collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
