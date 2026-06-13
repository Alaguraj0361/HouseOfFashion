import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Prices from "@/components/Prices";

export default function PricingPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }}>
                <section className="section container">
                    <div className="text-center">
                        <h1 className="section-title">Pricing & Packages</h1>
                        <div className="section-line"></div>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666' }}>
                            Transparent pricing for our specialized services. From school uniforms to
                            intricate bridal embroidery, we offer quality at the best value.
                        </p>
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--section-bg)' }}>
                    <div className="container">
                        <Prices />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
