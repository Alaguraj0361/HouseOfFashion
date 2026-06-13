import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Bridal Lehenga Stitching in Thoothukudi | Custom Wedding Lehengas",
    description: "Get bespoke bridal lehengas, ghagra cholis, and matching crop tops custom tailored in Thoothukudi. View stitching charges, styling details, and book consultation.",
};

const lehengaStyles = [
    { title: "Circular Flare Lehenga Set", price: "₹4,500", desc: "A gorgeous full circular umbrella skirt layout, featuring heavy panels, customized waist ties, and matching top." },
    { title: "Double Layer Can-Can Lehenga", price: "₹6,000", desc: "Heavy skirt customization containing double layered net mesh can-can inside for a gorgeous royal princess bounce." },
    { title: "Designer Crop Top & Skirt Set", price: "₹3,500", desc: "Modern crop top with styling necklines paired with ethnic pleated flared silk skirt, ideal for reception wear." },
    { title: "Grand Bridal Lehenga Set", price: "₹8,000 - ₹20,000+", desc: "Bespoke bridal embroidery, custom panels, double dupatta draping borders, coordinated design layout, and heavy side latkans." },
    { title: "Kids Silk Ghagra Choli Set", price: "₹1,500 onwards", desc: "Mini lehenga choli set tailored for girls using premium silk, brocade, and soft lining." }
];

export default function BridalLehengasPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/lehenga-bridal.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Royal Couture</span>
                        <h1>Bridal Lehengas</h1>
                        <p>Custom tailored wedding lehengas and ethnic crop tops with royal volume and fits on WGC Road, Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>A Royal Ensemble For Your Big Day</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                A wedding is a once-in-a-lifetime celebration, and your bridal attire should reflect nothing less than perfection. At House of Fashion, we design and stitch custom bridal lehengas that bring your dream wedding look to life. We specialize in circular cuts, panel layouts, and layered pleats to ensure the skirt has the perfect weight, drape, and bounce.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We integrate high-grade double layers of can-can (stiff crinoline net) inside the skirt lining to keep the flare round and beautiful. Our master tailors coordinate the skirt hem, waistband, blouse necklines, and dupatta borders to create a harmonious designer ensemble that fits flawlessly.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Lehenga Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Lehenga Style</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Kids Custom Ghagra Choli</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹1,500</td>
                                            <td style={{ padding: '1rem' }}>5 - 7 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Designer Crop Top & Skirt Set</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹3,500</td>
                                            <td style={{ padding: '1rem' }}>7 - 10 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Circular/Panelled Lehenga Set</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹4,500</td>
                                            <td style={{ padding: '1rem' }}>10 - 12 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Grand Bridal Lehenga (Canvas & Can-Can)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹8,000 - ₹20,000+</td>
                                            <td style={{ padding: '1rem' }}>15 - 20 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>What is Included in Our Bridal Service?</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Detailed fabric selection and drapes styling consultation.</li>
                                <li>Custom multi-panel (kali) calculation for maximum skirt circular volume.</li>
                                <li>Integrating double canvas sheets and premium net can-can layers.</li>
                                <li>Perfect matching zipper waist closure with hook and eye locking.</li>
                                <li>Matching handmade drawstrings (latkans/tassels) customized to your bridal colors.</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/lehenga-bridal.png" alt="Bridal Lehenga Couture Boutique" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Personal Design consult</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>Schedule a personal discussion with our lead dressmaker to sketch your wedding gown look.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Bridal Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Lehenga Styles Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Lehenga Catalogs</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Browse custom wedding lehengas and crop skirts stitched at our studio.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {lehengaStyles.map((style, index) => (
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
