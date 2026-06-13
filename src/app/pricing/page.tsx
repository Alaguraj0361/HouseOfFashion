import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Prices from "@/components/Prices";

export const metadata = {
    title: "Ladies Dress Stitching Charges in Thoothukudi | Custom Tailoring Prices",
    description: "Get transparent tailoring charges for ladies' garments in Thoothukudi. View rates for designer blouses, bridal Aari embroidery, salwars, lehengas, and uniforms.",
};

export default function PricingPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                <section className="section container">
                    <div className="text-center">
                        <h1 className="section-title">Stitching Rates & Packages</h1>
                        <div className="section-line"></div>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#555', fontSize: '1.1rem' }}>
                            We believe in fair, transparent pricing for all our tailoring and embroidery services. 
                            From simple alteration needs to grand custom wedding ensembles in Thoothukudi, explore our competitive rates below.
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
