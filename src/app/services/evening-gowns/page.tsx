import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Evening Gown Stitching in Thoothukudi | Custom Ladies Gowns",
    description: "Looking for a custom evening gown or reception dress tailor in Thoothukudi? We stitch modern Western gowns, maxi dresses, and fusion drapes with a perfect fit.",
};

const gownStyles = [
    { title: "Sleek Satin Evening Gown", price: "₹3,500", desc: "A flowing silk or satin dress with modern back cuts, cowl neck, side slit, and elegant waist lines." },
    { title: "Layered Organza / Net Gown", price: "₹4,500", desc: "Multi-layered skirt drapes with organza, net, and chiffon overlays, perfect for grand reception entries." },
    { title: "Indo-Western Fusion Drape Gown", price: "₹5,000", desc: "A creative mix of Western gowns with Indian drapes, featuring pre-stitched pleated shoulder cowls." },
    { title: "Structured Corset Evening Gown", price: "₹6,000", desc: "A high-fashion gown featuring corset bodice stitching, structural boning, padding, and back lace-ups." },
    { title: "Designer Ladies Jumpsuit / Playsuit", price: "₹2,500", desc: "Trendy one-piece trouser suits with designer sleeves, keyhole backs, and customized fabric belts." }
];

export default function EveningGownsPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/gown-reception.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Modern Silhouettes</span>
                        <h1>Evening Gowns & Western Wear</h1>
                        <p>Custom stitched evening gowns, party wear, and jumpsuits with contemporary cuts on WGC Road, Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Sleek, Modern, Couture</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                A designer gown should drape gracefully and highlight your silhouette. At House of Fashion, we custom-tailor a wide range of Western and Indo-western wear for ladies. We understand the drape of fluid fabrics like silk, satin, georgette, and organza, and use specialized stitches to ensure seams are clean and lightweight.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                From corset bodices with structured boning to flowing maxi skirts with cowls and side slits, our tailors ensure that the fit is snug yet highly comfortable. We also coordinate with lining choices to ensure the gown retains its flare without adding bulk.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Gown Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Gown Style</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Sleek Satin Gown (A-Line)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹3,500</td>
                                            <td style={{ padding: '1rem' }}>6 - 8 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Layered Net / Organza Gown</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹4,500</td>
                                            <td style={{ padding: '1rem' }}>8 - 10 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Structured Corset Dress / Gown</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹6,000</td>
                                            <td style={{ padding: '1rem' }}>10 - 12 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Designer Jumpsuit</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹2,500</td>
                                            <td style={{ padding: '1rem' }}>5 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Measurements Taken</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Chest size & Shoulder width</li>
                                <li>Waist circumference & Upper waist length</li>
                                <li>Hip circumference & Leg length for jumpsuits</li>
                                <li>Total height from shoulder to floor (with shoes on)</li>
                                <li>Bust point placement & Armhole diameter</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/gown-reception.png" alt="Ladies Custom Western Gown Stitching" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Heading to a Party?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>We offer express stitching options for gowns to meet your party schedule.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gown Styles Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Gown & Western Styles</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Browse contemporary gowns and western silhouettes customized at our boutique.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {gownStyles.map((style, index) => (
                                <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: 'var(--theme-color)', marginBottom: '0.5rem' }}>{style.title}</h3>
                                        <p style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>{style.price}</p>
                                        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.6' }}>{style.desc}</p>
                                    </div>
                                    <Link href="/contact" style={{ color: 'var(--theme-color)', fontWeight: '600', marginTop: '1.5rem', fontSize: '0.9rem', display: 'inline-block' }}>Enquire Design &rarr;</Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
