import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "Shop Natural Hair Oil, Butter, Mask & Mist",
  description:
    "Shop JJ Haircare's natural hair oil, scalp detox mask, hibiscus and moringa hair butters, and hair mist. Discover your haircare routine with products made in Nairobi, Kenya.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <main id="main" className="min-h-screen bg-jj-ivory flex flex-col">
      <Navbar />
      <div className="flex-1">
        <ProductGrid />
      </div>
      <Footer />
    </main>
  );
}
