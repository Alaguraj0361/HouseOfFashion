import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import AariGallery from "@/components/AariGallery";

export const metadata = {
    title: "Bridal Aari Work Blouses in Thoothukudi | Maggam Work Rates",
    description: "Looking for premium hand-stitched bridal Aari or Maggam embroidery blouses in Thoothukudi? See our rates, custom pattern catalog, and book an appointment.",
};

const embroideryStyles = [
    { title: "Standard Border Aari Work", price: "₹1,500 - ₹3,000", desc: "Elegant gold thread borders with minimal bead lines on the back neck and sleeves. Ideal for lightweight festival silk sarees." },
    { title: "Classic Floral Maggam Work", price: "₹3,500 - ₹5,000", desc: "Detailed floral creepers, leafy branch motifs, and mango patterns stitched using premium zardosi thread and kundan stones." },
    { title: "Grand Bridal Zardosi Embroidery", price: "₹5,500 - ₹12,000+", desc: "Full back coverage with grand wedding scenes, elephant-doli motifs, heavily embellished sleeves, and gold thread beadworks." },
    { title: "Intricate Cutwork Back Blouse", price: "₹4,000 - ₹7,000", desc: "Exquisite lattice cutworks along neck borders and sleeves, using premium gold mesh fabric overlayed with bead stitches." },
    { title: "3D Embossed Flower Work", price: "₹4,500 onwards", desc: "Beautiful raised thread loops and embossed pearl flowers that pop out, giving an elite reception-ready look." },
    { title: "Custom Initials & Motif Aari", price: "₹6,000 onwards", desc: "Add personal touch by embedding the bride & groom's names, wedding date, or custom motifs into the back neck canvas." }
];

export default function AariEmbroideryPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/aari-bridal-new.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Traditional Handcraft</span>
                        <h1>Aari & Maggam Work</h1>
                        <p>Hand-stitched needlework that transforms blouses into royal wedding ensembles in Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Bespoke Hand Needlework</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                Aari and Maggam embroidery are time-tested arts that require absolute concentration and master precision. In our WGC Road boutique, our team of in-house embroidery designers sit around the classic wooden frames (adda) to manually lock-stitch each thread, sequin, stone, and bead onto premium silk fabric.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We take great pride in our customization process. When you bring your saree to our Thoothukudi boutique, we analyze the saree borders, colors, and body motifs. We then sketch a custom layout, transfer it onto the fabric, and work for over 20 to 100 hours to create a masterpiece exclusively for your big day.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Embroidery Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Embroidery Type</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Simple Thread Border Aari</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹1,500</td>
                                            <td style={{ padding: '1rem' }}>4 - 6 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Kundan & Bead Floral Maggam</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹3,500</td>
                                            <td style={{ padding: '1rem' }}>7 - 10 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Grand Bridal Zardosi Blouse</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹5,500 - ₹12,000+</td>
                                            <td style={{ padding: '1rem' }}>14 - 20 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Cutwork & Embossed Sleeve Blouse</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹4,500</td>
                                            <td style={{ padding: '1rem' }}>10 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>What Makes Our Embroidery Premium?</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Use of premium quality non-tarnishing gold and silver metallic threads (Zari).</li>
                                <li>Real glass Kundan stones and high-shine copper-cut beads that catch light beautifully.</li>
                                <li>Strictly double-locked stitches to ensure no beads slip off during wear.</li>
                                <li>High-grade cotton back linings to prevent embroidery knot scratches on your skin.</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/aari-bridal-new.png" alt="Bridal Maggam Hand Embroidery Blouse" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Planning Your Wedding?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>Book a slot in advance so we can allocate our master embroidery artists for your big day.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Bridal Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category-based Aari Design Gallery */}
                <AariGallery />
            </main>
            <Footer />
        </>
    );
}
