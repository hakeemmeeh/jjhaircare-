import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HairQuizPreview from "@/components/HairQuizPreview";

export const metadata = {
  title: "Quiz Preview",
  description: "Preview of the JJ Haircare routine quiz.",
  alternates: { canonical: "/quiz" },
  robots: { index: false, follow: true },
};

export default function HairQuizPreviewPage() {
  return (
    <main id="main" className="bg-jj-ivory min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <HairQuizPreview />
      </div>
      <Footer />
    </main>
  );
}