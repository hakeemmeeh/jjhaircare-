"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, Sparkles, Leaf, Droplets, Target, Scissors } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import OrderWizard from "@/components/OrderWizard";

type Step = "intro" | "texture" | "porosity" | "concern" | "routine" | "result";
type Texture = "loose-curls" | "tight-curls" | "coily" | "locs";
type Porosity = "low" | "medium" | "high" | "unsure";
type Concern = "growth" | "moisture" | "scalp" | "frizz" | "shine";
type RoutinePref = "minimal" | "full";

interface QuizState {
  texture: Texture | null;
  porosity: Porosity | null;
  concern: Concern | null;
  routine: RoutinePref | null;
}

const STEPS: { id: Step; label: string }[] = [
  { id: "intro", label: "Start" },
  { id: "texture", label: "Texture" },
  { id: "porosity", label: "Porosity" },
  { id: "concern", label: "Concern" },
  { id: "routine", label: "Routine" },
  { id: "result", label: "Result" },
];

const TEXTURES: { id: Texture; label: string; desc: string; icon: typeof Scissors }[] = [
  { id: "loose-curls", label: "Loose curls (3A–3B)", desc: "Defined S-shaped curls", icon: Scissors },
  { id: "tight-curls", label: "Tight curls (3C)", desc: "Springy corkscrew curls", icon: Scissors },
  { id: "coily", label: "Coily (4A–4C)", desc: "Zig-zag or tight coils", icon: Scissors },
  { id: "locs", label: "Locs / Braids", desc: "Protective styles", icon: Scissors },
];

const POROSITIES: { id: Porosity; label: string; desc: string; icon: typeof Droplets }[] = [
  { id: "low", label: "Low", desc: "Product sits on hair, slow to absorb", icon: Droplets },
  { id: "medium", label: "Medium", desc: "Absorbs and retains moisture well", icon: Droplets },
  { id: "high", label: "High", desc: "Absorbs fast but loses moisture fast", icon: Droplets },
  { id: "unsure", label: "Not sure", desc: "I'll skip this step", icon: Droplets },
];

const CONCERNS: { id: Concern; label: string; desc: string; icon: typeof Target }[] = [
  { id: "growth", label: "Length & growth", desc: "Want longer, stronger hair", icon: Target },
  { id: "moisture", label: "Dryness & moisture", desc: "Hair feels dry, brittle", icon: Target },
  { id: "scalp", label: "Scalp health", desc: "Buildup, itch, flakes", icon: Target },
  { id: "frizz", label: "Frizz & definition", desc: "Want more defined curls", icon: Target },
  { id: "shine", label: "Shine & softness", desc: "Dull hair, want glow", icon: Target },
];

const ROUTINES: { id: RoutinePref; label: string; desc: string; steps: number; icon: typeof Leaf }[] = [
  { id: "minimal", label: "Minimal (2 steps)", desc: "Cleanse + moisturise only", steps: 2, icon: Leaf },
  { id: "full", label: "Full routine (4 steps)", desc: "Cleanse, treat, moisturise, seal", steps: 4, icon: Leaf },
];

type ScoredProduct = {
  product: (typeof PRODUCTS)[number];
  score: number;
  reasons: string[];
};

function priceOf(price?: string): number {
  return price ? Number(price.replace(/[^\d]/g, "")) || 0 : 0;
}

function scoreProduct(p: (typeof PRODUCTS)[number], state: QuizState): ScoredProduct {
  let score = 0;
  const reasons: string[] = [];
  const { texture, porosity, concern, routine } = state;

  const hairTypeMatch = p.hairTypes.toLowerCase();
  const normalizedHairTypeMatch = hairTypeMatch.replace(/[–—]/g, "-");
  const supportsCurlRange = normalizedHairTypeMatch.includes("3a-4c");
  const matchesTexture =
    (texture === "loose-curls" &&
      (supportsCurlRange || hairTypeMatch.includes("3a") || hairTypeMatch.includes("3b"))) ||
    (texture === "tight-curls" && (supportsCurlRange || hairTypeMatch.includes("3c"))) ||
    (texture === "coily" &&
      (supportsCurlRange ||
        hairTypeMatch.includes("4a") ||
        hairTypeMatch.includes("4b") ||
        hairTypeMatch.includes("4c")));

  if (matchesTexture) {
    score += 3;
    reasons.push("your selected hair texture");
  }
  if (texture === "locs" && (hairTypeMatch.includes("loc") || hairTypeMatch.includes("protective"))) {
    score += 2;
    reasons.push("protective styles");
  }

  if (porosity === "low" && hairTypeMatch.includes("low-porosity")) {
    score += 2;
    reasons.push("low-porosity hair");
  }
  if (porosity === "high" && hairTypeMatch.includes("high-porosity")) {
    score += 2;
    reasons.push("high-porosity hair");
  }
  if (porosity === "medium") score += 1;

  const benefitText = p.benefits.join(" ").toLowerCase();
  const matchesConcern =
    (concern === "growth" && (benefitText.includes("growth") || benefitText.includes("strengthen"))) ||
    (concern === "moisture" && (benefitText.includes("moistur") || benefitText.includes("hydrat"))) ||
    (concern === "scalp" &&
      (benefitText.includes("scalp") || benefitText.includes("build-up") || benefitText.includes("detox"))) ||
    (concern === "frizz" && (benefitText.includes("frizz") || benefitText.includes("defin"))) ||
    (concern === "shine" && (benefitText.includes("shine") || benefitText.includes("glow")));
  if (matchesConcern) {
    score += 3;
    reasons.push("your selected hair concern");
  }

  if (routine === "minimal" && (p.slug === "herbal-hair-oil" || p.slug === "hair-mist")) score += 1;
  if (routine === "full") score += 1;

  return { product: p, score, reasons };
}

function getRecommendations(state: QuizState) {
  const scored = PRODUCTS.map((product) => scoreProduct(product, state)).sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, 3);
  return {
    primary: top[0] ?? null,
    supporting: top.slice(1),
    routineSlugs: top.map((item) => item.product.slug),
  };
}

export default function HairQuizPreview() {
  const [step, setStep] = useState<Step>("intro");
  const [state, setState] = useState<QuizState>({ texture: null, porosity: null, concern: null, routine: null });
  const [direction, setDirection] = useState(1);
  const [showOrderWizard, setShowOrderWizard] = useState(false);

  const currentIndex = STEPS.findIndex((item) => item.id === step);
  const questionIndex = currentIndex - 1;
  const canNext = (() => {
    switch (step) {
      case "intro": return true;
      case "texture": return !!state.texture;
      case "porosity": return true; // optional
      case "concern": return !!state.concern;
      case "routine": return !!state.routine;
      default: return false;
    }
  })();

  const handleNext = () => {
    if (!canNext) return;
    setDirection(1);
    const nextIndex = Math.min(currentIndex + 1, STEPS.length - 1);
    setStep(STEPS[nextIndex].id);
  };

  const handleBack = () => {
    setDirection(-1);
    const prevIndex = Math.max(currentIndex - 1, 0);
    setStep(STEPS[prevIndex].id);
  };

  const handleSelect = <Key extends keyof QuizState,>(key: Key, value: QuizState[Key]) => {
    setState((current) => ({ ...current, [key]: value }));
    if (step !== "porosity") handleNext();
  };

  const startOrder = () => setShowOrderWizard(true);

  const introVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } };
  const stepVariants = { initial: { opacity: 0, x: direction * 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: direction * -20 } };
  const recommendations = step === "result" ? getRecommendations(state) : null;
  const primary = recommendations?.primary ?? null;
  const supporting = recommendations?.supporting ?? [];
  const routineSlugs = recommendations?.routineSlugs ?? [];
  const recommendedProducts = primary ? [primary, ...supporting] : [];
  const total = recommendedProducts.reduce((sum, item) => sum + priceOf(item.product.price), 0);
  const hasAllPrices = recommendedProducts.every((item) => Boolean(item.product.price));

  return (
    <div className="bg-jj-ivory min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-jj-charcoal/70" aria-live="polite">
              {step === "intro"
                ? "Start"
                : step === "result"
                  ? "Your results"
                  : `Step ${questionIndex + 1} of ${STEPS.length - 2}`}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-jj-black">
              {STEPS[currentIndex].label}
            </span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {STEPS.slice(1, -1).map((st, i) => (
              <span key={st.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-jj-black/10">
                <span className={`block h-full rounded-full bg-jj-black transition-all duration-500 ${i < questionIndex ? "w-full" : i === questionIndex ? "w-1/2" : "w-0"}`} />
              </span>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={step} custom={direction} variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2, ease: "easeOut" }}>
            {/* INTRO */}
            {step === "intro" && (
              <motion.div variants={introVariants} initial="initial" animate="animate" exit="exit" className="text-center py-12 md:py-20">
                <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-jj-forest/10 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-jj-gold" />
                </div>
                <h1 className="font-serif text-4xl md:text-6xl text-jj-black mb-6 leading-tight">
                  Find your <span className="text-jj-olive">perfect routine</span>
                </h1>
                <p className="text-lg md:text-xl text-jj-charcoal/80 font-light leading-relaxed mb-10 max-w-xl mx-auto">
                  Answer 4 quick questions. Get a routine that fits your hair type and goals.
                </p>
                <button onClick={handleNext} className="inline-flex items-center justify-center gap-2.5 rounded-full bg-jj-black text-white font-medium px-10 py-5 uppercase tracking-widest text-sm hover:bg-jj-olive transition-colors shadow-lg">
                  Start quiz
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {/* TEXTURE */}
            {step === "texture" && (
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-jj-black mb-2">What&apos;s your hair texture?</h2>
                <p className="text-jj-charcoal/70 mb-8">Choose the closest match.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {TEXTURES.map(t => {
                    const on = state.texture === t.id;
                    return (
                      <button key={t.id} type="button" onClick={() => handleSelect("texture", t.id)} className={`group flex items-center gap-4 rounded-2xl border px-5 py-4 min-h-[80px] text-left transition-all ${on ? "border-jj-black bg-jj-black text-white shadow-lg" : "border-jj-black/15 bg-white/60 hover:border-jj-black/60 hover:-translate-y-0.5"}`}>
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${on ? "bg-white/15 text-white" : "bg-jj-black/5 text-jj-black"}`}>
                          <t.icon className="w-6 h-6" />
                        </span>
                        <div>
                          <span className="block text-base font-medium">{t.label}</span>
                          <span className={`block text-sm ${on ? "text-white/75" : "text-jj-charcoal/70"}`}>{t.desc}</span>
                        </div>
                        {on && <Check className="h-5 w-5 shrink-0 ml-auto text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* POROSITY */}
            {step === "porosity" && (
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-jj-black mb-2">How does your hair take in water?</h2>
                <p className="text-jj-charcoal/70 mb-8">Porosity means how easily hair takes in and holds water. Choose an option if you know; this question is optional.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {POROSITIES.map(p => {
                    const on = state.porosity === p.id;
                    return (
                      <button key={p.id} type="button" onClick={() => handleSelect("porosity", p.id)} className={`group flex flex-col items-start gap-2 rounded-2xl border px-5 py-4 min-h-[80px] text-left transition-all ${on ? "border-jj-black bg-jj-black text-white shadow-lg" : "border-jj-black/15 bg-white/60 hover:border-jj-black/60 hover:-translate-y-0.5"}`}>
                        <div className="flex items-center gap-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? "bg-white/15 text-white" : "bg-jj-black/5 text-jj-black"}`}>
                            <p.icon className="w-5 h-5" />
                          </span>
                          <div>
                            <span className="block text-base font-medium">{p.label}</span>
                            <span className={`block text-sm ${on ? "text-white/75" : "text-jj-charcoal/70"}`}>{p.desc}</span>
                          </div>
                        </div>
                        {on && <Check className="h-5 w-5 shrink-0 ml-auto text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CONCERN */}
            {step === "concern" && (
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-jj-black mb-2">What&apos;s your main hair concern?</h2>
                <p className="text-jj-charcoal/70 mb-8">Pick the one that matters most right now.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CONCERNS.map(c => {
                    const on = state.concern === c.id;
                    return (
                      <button key={c.id} type="button" onClick={() => handleSelect("concern", c.id)} className={`group flex items-center gap-4 rounded-2xl border px-5 py-4 min-h-[80px] text-left transition-all ${on ? "border-jj-black bg-jj-black text-white shadow-lg" : "border-jj-black/15 bg-white/60 hover:border-jj-black/60 hover:-translate-y-0.5"}`}>
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${on ? "bg-white/15 text-white" : "bg-jj-black/5 text-jj-black"}`}>
                          <c.icon className="w-6 h-6" />
                        </span>
                        <div>
                          <span className="block text-base font-medium">{c.label}</span>
                          <span className={`block text-sm ${on ? "text-white/75" : "text-jj-charcoal/70"}`}>{c.desc}</span>
                        </div>
                        {on && <Check className="h-5 w-5 shrink-0 ml-auto text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ROUTINE */}
            {step === "routine" && (
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-jj-black mb-2">How involved do you want your routine?</h2>
                <p className="text-jj-charcoal/70 mb-8">We&apos;ll tailor the steps to your lifestyle.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {ROUTINES.map(r => {
                    const on = state.routine === r.id;
                    return (
                      <button key={r.id} type="button" onClick={() => handleSelect("routine", r.id)} className={`group flex flex-col items-start gap-3 rounded-2xl border p-5 min-h-[100px] text-left transition-all ${on ? "border-jj-black bg-jj-black text-white shadow-lg" : "border-jj-black/15 bg-white/60 hover:border-jj-black/60 hover:-translate-y-0.5"}`}>
                        <div className="flex items-center gap-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? "bg-white/15 text-white" : "bg-jj-black/5 text-jj-black"}`}>
                            <r.icon className="w-5 h-5" />
                          </span>
                          <div>
                            <span className="block text-lg font-medium">{r.label}</span>
                            <span className={`block text-sm ${on ? "text-white/75" : "text-jj-charcoal/70"}`}>{r.desc}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-mono">{r.steps} steps</span>
                          <span aria-hidden="true">·</span>
                          <span>{on ? "Selected" : "Tap to choose"}</span>
                        </div>
                        {on && <Check className="h-5 w-5 shrink-0 ml-auto text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* RESULT */}
            {step === "result" && primary && (
              <div>
                <nav aria-label="Breadcrumb" className="mb-6 text-sm text-jj-charcoal/70">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link href="/" className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest">
                        Home
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link href="/quiz" className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-forest">
                        Hair quiz
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-jj-black">Your routine</li>
                  </ol>
                </nav>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
                  <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-jj-gold/20 flex items-center justify-center">
                    <Check className="w-8 h-8 text-jj-gold" />
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl text-jj-black mb-3">Your routine is ready</h2>
                  <p className="text-jj-charcoal/70 mb-10">Based on your answers, here&apos;s what we recommend.</p>
                </motion.div>

                <div className="space-y-6">
                  {/* Primary */}
                  <Link
                    href={`/products/${primary.product.slug}`}
                    aria-label={`View ${primary.product.name.replace("JJ Haircare ", "")} product details`}
                    className="group relative block cursor-pointer rounded-2xl border border-jj-gold/30 bg-white/70 p-6 shadow-lg transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-gold md:p-8"
                  >
                    <span className="absolute -top-3 left-6 bg-jj-ivory px-2 text-xs font-mono uppercase tracking-widest text-jj-gold">Hero product</span>
                    <div className="flex gap-6">
                      <div className="relative h-24 w-24 md:h-32 md:w-32 shrink-0 rounded-xl overflow-hidden">
                        <Image src={primary.product.image} alt={primary.product.name} fill sizes="(min-width: 768px) 128px, 96px" className="object-cover" />
                        {primary.product.badge && (
                          <span className="absolute top-2 right-2 text-xs font-medium bg-jj-black text-white px-2 py-1 rounded">{primary.product.badge}</span>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-serif text-xl md:text-2xl text-jj-black mb-1">{primary.product.name.replace("JJ Haircare ", "")}</h3>
                        <p className="text-jj-olive font-medium mb-2">{primary.product.tagline}</p>
                        <p className="text-jj-charcoal/70 text-sm mb-4 line-clamp-2">{primary.product.description}</p>
                        <p className="text-sm text-jj-charcoal/70 mb-3">
                          {primary.reasons.length > 0
                            ? `Why it matches: ${primary.reasons.join(" and ")}.`
                            : "A starting point based on your routine preference."}
                        </p>
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-2xl text-jj-black">{primary.product.price}</span>
                          <span className="text-sm font-mono text-jj-gold uppercase tracking-widest">{primary.product.size}</span>
                        </div>
                      </div>
                    </div>
                    <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-jj-charcoal/80">
                      {primary.product.benefits.slice(0, 4).map((b, i) => (
                        <li key={i} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-jj-gold" />{b}</li>
                      ))}
                    </ul>
                  </Link>

                  {/* Supporting */}
                  {supporting.length > 0 && (
                    <div>
                      <h4 className="font-serif text-xl text-jj-black mb-4">Complete your routine</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {supporting.map(({ product, reasons }) => (
                          <Link key={product.slug} href={`/products/${product.slug}`} className="group relative cursor-pointer rounded-2xl border border-jj-black/10 bg-white/60 p-4 transition-all hover:border-jj-accent/50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jj-gold">
                            <div className="relative h-20 w-20 mx-auto rounded-xl overflow-hidden mb-3">
                              <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" />
                            </div>
                            <h5 className="font-medium text-jj-black text-center mb-1">{product.name.replace("JJ Haircare ", "")}</h5>
                            <p className="text-sm text-jj-charcoal/70 text-center">{product.price}</p>
                            <p className="mt-2 text-xs text-jj-charcoal/70 text-center">
                              {reasons.length > 0 ? reasons.join(" · ") : "A supporting pick for your routine."}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bundle CTA */}
                  <div className="rounded-[1.75rem] border border-jj-black/10 bg-white/70 p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div>
                        <p className="text-sm text-jj-charcoal/60 mb-1">Recommended products ({routineSlugs.length})</p>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                          <span className="font-serif text-3xl md:text-4xl text-jj-black">
                            {hasAllPrices ? `KES ${total.toLocaleString("en-US")}` : "Ask us for pricing"}
                          </span>
                          {hasAllPrices && <span className="text-sm text-jj-charcoal/60">Product total before delivery</span>}
                        </div>
                      </div>
                      <button onClick={startOrder} className="inline-flex items-center justify-center gap-2.5 rounded-full bg-jj-black hover:bg-jj-olive text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors shrink-0 shadow-lg">
                        <Sparkles className="w-5 h-5" />
                        Start my order
                      </button>
                    </div>
                  </div>

                  {/* Retake */}
                  <button onClick={() => { setState({ texture: null, porosity: null, concern: null, routine: null }); setStep("intro"); }} className="w-full py-3 text-sm uppercase tracking-widest text-jj-charcoal/70 hover:text-jj-black underline underline-offset-4">
                    Retake quiz
                  </button>
                </div>
              </div>
            )}
            {step === "result" && !primary && (
              <div className="rounded-2xl border border-jj-black/10 bg-white/70 p-8 text-center">
                <h2 className="font-serif text-3xl text-jj-black mb-3">No close match yet</h2>
                <p className="text-jj-charcoal/70 mb-6">Browse the full product range or contact us for a personal recommendation.</p>
                <Link href="/products" className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-jj-black px-6 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-jj-olive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jj-forest">
                  Browse products
                </Link>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-jj-black/10 pt-6">
          {step !== "intro" && step !== "result" && (
            <button onClick={handleBack} className="inline-flex items-center gap-2 rounded-full py-3 px-4 min-h-[48px] text-sm uppercase tracking-widest text-jj-charcoal/80 hover:bg-jj-black/5 hover:text-jj-black transition-colors">
              <ChevronRight className="h-4 w-4 rotate-180" />
              Back
            </button>
          )}
          {step !== "intro" && step !== "result" && (
            <button onClick={handleNext} disabled={!canNext} className="inline-flex items-center justify-center gap-2.5 rounded-full bg-jj-black text-white font-medium px-8 py-4 min-h-[52px] uppercase tracking-wider text-sm shadow-lg shadow-jj-black/10 hover:bg-jj-olive transition-colors disabled:opacity-40 disabled:shadow-none disabled:hover:bg-jj-black">
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* OrderWizard Modal */}
        {showOrderWizard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-white rounded-3xl p-6 md:p-8">
              <button onClick={() => setShowOrderWizard(false)} className="absolute top-4 right-4 text-jj-charcoal/60 hover:text-jj-black">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <OrderWizard initialProductSlugs={routineSlugs} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}