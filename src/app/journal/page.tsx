import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import JournalFull from "@/components/JournalFull";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "Natural Hair Care Journal & Guides",
  description:
    "Practical guides to hair oil, hydration and natural-hair routines from JJ Haircare in Nairobi, Kenya.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <main id="main" className="bg-jj-ivory min-h-screen flex flex-col">
      <Navbar />
      <div className="pt-16 md:pt-24 flex-1">
        <JournalFull />
      </div>
      <Footer />
    </main>
  );
}
