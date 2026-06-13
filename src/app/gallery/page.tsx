import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryTabs from "@/components/GalleryTabs";

export const metadata = {
    title: "Our Tailoring Design Gallery | House of Fashion Thoothukudi",
    description: "Browse our boutique design gallery in Thoothukudi. See our customized bridal blouses, designer Anarkali suits, Aari work, and wedding lehengas.",
};

export default function GalleryPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                <section className="section container">
                    <div className="text-center">
                        <h1 className="section-title">Bespoke Design Gallery</h1>
                        <div className="section-line"></div>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#555', fontSize: '1.1rem' }}>
                            Explore our portfolio of custom-tailored designs stitched with love in Thoothukudi. 
                            From heavy bridal Maggam blouses to modern Western drapes, discover inspiration for your next outfit.
                        </p>
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--section-bg)' }}>
                    <div className="container">
                        <GalleryTabs />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
