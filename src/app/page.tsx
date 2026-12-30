import { BackgroundLayer } from "@/components/background-layer";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { PortfolioNav } from "@/components/portfolio-nav";
import { Certifications } from "@/components/certifications";
import { Projects } from "@/components/projects";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://carlosmansour.com/#person",
      name: "Carlos Mansour",
      url: "https://carlosmansour.com",
      jobTitle: "Software Developer and AI Expert",
      description:
        "A software developer and AI expert in Dubai building websites, mobile apps, and AI-powered products.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      sameAs: [
        "https://github.com/Thriompa",
        "https://www.linkedin.com/in/carlos-mansour-263464399",
      ],
      knowsAbout: [
        "Full-stack web development",
        "Artificial intelligence",
        "Next.js",
        "React",
        "TypeScript",
        "Mobile development",
        "Game development",
        "AI automation",
        "UI and UX design",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://carlosmansour.com/#website",
      url: "https://carlosmansour.com",
      name: "Carlos Mansour",
      inLanguage: "en",
      about: {
        "@id": "https://carlosmansour.com/#person",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="relative min-h-screen overflow-x-clip">
        <BackgroundLayer />
        <PortfolioNav />
        <main className="relative z-10">
          <Hero />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
