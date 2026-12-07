import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HairQuizPreview from "@/components/HairQuizPreview";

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