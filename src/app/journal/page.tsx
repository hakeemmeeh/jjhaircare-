import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import JournalFull from "@/components/JournalFull";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "Our Journal — How JJ Haircare Began",
  description:
    "The origin story of JJ Haircare: how three founders in Nairobi set out to bring simple, plant-based hair care to every crown.",
  path: "/journal",
});

export default function JournalPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "It Began in the Kitchen",
    description:
      "The origin story of JJ Haircare and how three founders in Nairobi set out to bring simple, plant-based hair care to every crown.",
    image: `${SITE_URL}/images/about-banner-v3.jpg`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: `${SITE_URL}/journal`,
  };

  return (
    <main id="main" className="bg-jj-ivory min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Navbar />
      <div className="pt-16 md:pt-24 flex-1">
        <JournalFull />
      </div>
      <Footer />
    </main>
  );
}
