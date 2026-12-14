export type Product = {
  name: string;
  slug: string;
  /** Short marketing tagline, e.g. "Nourish. Strength. Grow." */
  tagline?: string;
  description: string;
  /** Shown as-is. Leave unset to show "Message us for price". */
  price?: string;
  availability?: "InStock" | "BackOrder";
  size?: string;
  image: string;
  /** Additional photos for the product gallery. */
  gallery?: string[];
  /** Tailwind aspect class for the gallery. Defaults to "aspect-square". */
  imageAspect?: string;
  /** How the card image fits its square frame. Defaults to "cover". Use "contain" for non-square art. */
  imageFit?: "cover" | "contain";
  /** 1200x630 social share image. Falls back to `image` if unset. */
  ogImage?: string;
  /** Optional second photo shown on hover (texture, back of pack, etc.). */
  hoverImage?: string;
  /** Corner badge, e.g. "Best seller", "New". */
  badge?: string;
  /** Key benefits shown as a checklist. */
  benefits: string[];
  /** Ingredients description. */
  ingredients: string;
  /** How-to-use steps, newline-separated. */
  howToUse: string;
  /** Who the product is good for. */
  hairTypes: string;
  /** Optional verified aggregate rating; omit unless sourced from real customer reviews. */
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
  };
};

export const PRODUCTS: Product[] = [
  {
    name: "JJ Haircare Herbal Hair Oil",
    slug: "herbal-hair-oil",
    tagline: "Nourish. Strength. Grow.",
    description: "A 100% natural herbal hair oil made to nourish and strengthen hair, support healthy growth and reduce breakage. Healthy hair, naturally.",
    price: "KES 1,000",
    size: "200ml",
    image: "/images/herbal-hair-oil-marble.png",
    ogImage: "/images/og-herbal-hair-oil.jpg",
    gallery: ["/images/herbal-oil-face-v5.jpg", "/images/herbal-hair-oil-v2.jpg", "/images/herbal-oil-pour-v5.jpg"],
    imageAspect: "aspect-square",
    hoverImage: "/images/herbal-oil-face-v5.jpg",
    badge: "Best seller",
    benefits: ["Nourishes hair", "Strengthens hair", "Promotes hair growth", "Reduces hair breakage"],
    ingredients: "A blend of natural herbal oils — including coconut, sunflower and castor oil — infused with herbs known to nourish the scalp and strengthen strands. 100% natural, no mineral oil or parabens. The full ingredient list is printed on the bottle.",
    howToUse: "1. Start with a small amount\n2. Apply to your scalp and hair as directed\n3. Gently massage your scalp\n4. Distribute through your hair, focusing on the lengths and ends\n5. Adjust the amount according to your hair length and thickness",
    hairTypes: "Good for natural, curly and coily hair (3A–4C). Especially helpful for low-porosity hair that needs lightweight moisture and for high-porosity hair that needs strengthening.",
  },
  {
    name: "JJ Haircare Scalp Detox Mask",
    slug: "scalp-detox-mask",
    tagline: "Cleanse. Moisturise. Repair.",
    description: "A scalp detox mask featuring Qasil, flaxseed, honey, rice protein and vitamin B5 to cleanse build-up and hydrate the scalp and hair.",
    price: "KES 1,500",
    size: "100ml scalp mask",
    image: "/images/scalp-detox-studio.png",
    ogImage: "/images/og-scalp-detox-mask.jpg",
    gallery: ["/images/scalp-detox-sq-1-v4.jpg", "/images/scalp-detox-for-you-v5.jpg"],
    imageAspect: "aspect-square",
    hoverImage: "/images/scalp-detox-for-you-v5.jpg",
    badge: "New",
    benefits: ["Detoxifies the scalp", "Removes build-up", "Hydrates", "Helps repair dry, stressed hair", "Features Qasil, flaxseed, honey, rice protein and vitamin B5"],
    ingredients: "Featured ingredients include Qasil, flaxseed, honey, rice protein and vitamin B5. Refer to the tube for the full ingredient list.",
    howToUse: "1. Apply to clean scalp and hair\n2. Massage gently and leave for 20–30 minutes\n3. Rinse thoroughly with lukewarm water\n4. Use 1–2 times a week for best results",
    hairTypes: "Good for all hair types, especially those with product build-up, dry or itchy scalp, or flakiness. Safe for colour-treated hair.",
  },
  {
    name: "JJ Haircare Hibiscus Hair Butter",
    slug: "hibiscus-hair-butter",
    tagline: "Moisture. Shine. Strength.",
    description: "JJ Haircare Hibiscus Hair Butter is a rich, moisturising hair treatment made with hibiscus extract, shea butter, aloe vera and natural oils. Designed for dry, damaged and high-porosity hair, it helps maintain moisture, enhance natural shine and reduce breakage. Suitable for natural hair textures from 3A to 4C.",
    price: "KES 1,500",
    image: "/images/hibiscus-hair-butter-glow.png",
    ogImage: "/images/og-hibiscus-hair-butter.jpg",
    gallery: ["/images/hibiscus-hair-butter-showcase.png", "/images/hibiscus-hair-butter-v2.jpg", "/images/hibiscus-hair-butter-card-v2.jpg"],
    imageAspect: "aspect-[3/2]",
    imageFit: "contain",
    hoverImage: "/images/hibiscus-hair-butter-showcase.png",
    badge: "Best seller",
    benefits: ["Deep moisturization", "Adds natural shine", "Reduces breakage", "Strengthens hair"],
    ingredients: "Hibiscus extract, shea butter, aloe vera and natural oils — 100% natural ingredients. Hibiscus is rich in amino acids and antioxidants that strengthen hair and add shine. The full list is printed on the jar.",
    howToUse: "Warm a small amount between your palms and work it through your hair, focusing on the lengths and ends.",
    hairTypes: "Good for dry, damaged or colour-treated hair (3A–4C). Ideal for thick, high-porosity hair that needs deep, long-lasting moisture. A little goes a long way.",
  },
  {
    name: "JJ Haircare Moringa Hair Butter",
    slug: "moringa-hair-butter",
    tagline: "Nourish. Strength. Grow.",
    description: "A rich, creamy hair butter made with moringa and 100% natural ingredients. It deeply moisturises dry hair, strengthens strands and supports healthy-looking growth, leaving hair soft, nourished and easy to manage.",
    price: "KES 1,500",
    image: "/images/moringa-hair-butter-mint-luxe.png",
    ogImage: "/images/og-moringa-hair-butter.jpg",
    gallery: ["/images/moringa-hair-butter-showcase.png", "/images/moringa-hair-butter-v2.jpg"],
    imageAspect: "aspect-square",
    hoverImage: "/images/moringa-hair-butter-showcase.png",
    benefits: ["Deeply moisturises", "Strengthens hair", "Promotes hair growth", "Leaves hair soft and manageable", "Rich, creamy texture"],
    ingredients: "Moringa oil, shea butter and natural oils — 100% natural. Moringa is rich in vitamins A and E, zinc and silica, which nourish the scalp and support healthy hair growth. The full list is printed on the jar.",
    howToUse: "1. Start with clean hair, damp or dry\n2. Warm a small amount between your palms\n3. Work it through your lengths and ends, section by section\n4. Style as usual — a little goes a long way",
    hairTypes: "Good for natural, curly and coily hair (3A–4C), especially fine to medium strands that need moisture without heavy buildup. Also great for protective styling and twist-outs.",
  },
  {
    name: "JJ Haircare Hair Mist",
    slug: "hair-mist",
    tagline: "Refresh. Nourish. Shine.",
    description: "A lightweight everyday mist that refreshes your hair, adds natural shine and helps tame frizz — hair care, all day. Perfect for a quick refresh between wash days.",
    price: "KES 1,500",
    image: "/images/hair-mist-mint-ad.png",
    ogImage: "/images/og-hair-mist.jpg",
    gallery: ["/images/hair-mist-amber-ad.png", "/images/hair-mist-sq-v6.jpg"],
    imageAspect: "aspect-square",
    hoverImage: "/images/hair-mist-amber-ad.png",
    badge: "New",
    benefits: ["Nourishes hair", "Adds natural shine", "Reduces frizz", "Strengthens hair", "Refreshes hair through the day"],
    ingredients: "A lightweight blend of floral waters, aloe vera juice and natural oils in a sprayable formula. No silicones or drying alcohols. The full ingredient list is printed on the bottle.",
    howToUse: "1. Hold the bottle about 15–20 cm from your hair\n2. Mist evenly over damp or dry hair\n3. Smooth through with your hands or a brush\n4. Reapply through the day whenever hair needs a refresh",
    hairTypes: "Good for all hair types — especially curly and coily hair (3A–4C) that needs daily frizz control and shine between wash days. Safe for colour-treated and heat-styled hair.",
  },
];

/** Query `?goal=` on `/products` → scroll + highlight this card slug. */
export const GOAL_TO_PRODUCT_SLUG: Record<string, string> = {
  hydration: "hibiscus-hair-butter",
  growth: "herbal-hair-oil",
  scalp: "scalp-detox-mask",
  shine: "hibiscus-hair-butter",
};
