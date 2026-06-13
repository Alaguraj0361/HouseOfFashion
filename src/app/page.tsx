import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import Services from "@/components/Services";
import AariHighlights from "@/components/AariHighlights";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryTabs from "@/components/GalleryTabs";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutPreview />
        <Services />
        <AariHighlights />
        <WhyChooseUs />
        <section id="gallery" className="section container">
          <div className="text-center">
            <h2 className="section-title">Latest Collections</h2>
            <div className="section-line"></div>
            <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', color: '#666' }}>
              Explore our exclusive range of custom-tailored masterpieces.
            </p>
          </div>
          <GalleryTabs limit={6} showViewAll={true} />
        </section>
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
