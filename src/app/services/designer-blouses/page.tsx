import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Designer Blouses Stitching in Thoothukudi | Blouse Patterns & Rates",
    description: "Get perfect-fit designer blouses stitched at our boutique in Thoothukudi. We specialize in princess cut, padded blouses, high neck, boat neck, and trendy sleeve patterns.",
};

const blouseStyles = [
    { title: "Classic Princess Cut Blouse", price: "₹550", desc: "Our most popular cut, offering a clean silhouette, smooth fit, and padded or non-padded linings." },
    { title: "Elegant Boat Neck Blouse", price: "₹700", desc: "A stylish neckline that flatters the shoulders, perfect for designer net and silk sarees." },
    { title: "Royal High Collar Neck Blouse", price: "₹850", desc: "High-end corporate and traditional look, featuring fabric buttons, Chinese collar, or keyhole back." },
    { title: "Glamorous Backless / Dori Blouse", price: "₹800", desc: "Sensational deep back neck designs with handmade matching fabric tassels (latkans) and dori tie-ups." },
    { title: "Puff & Balloon Sleeve Blouse", price: "₹650", desc: "Vintage to modern puff designs including retro Madras puffs, elastic cuffs, and organza layers." },
    { title: "Couture Padded Corset Blouse", price: "₹1,200", desc: "High-structure corset fitting with built-in padding, princess boning, and custom side/back zip closure." }
];

export default function DesignerBlousesPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/blouse-designer.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Bespoke Couture</span>
                        <h1>Designer Blouses</h1>
                        <p>Custom tailors specializing in flawless drapes and perfect fits on WGC Road, Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Tailored to Perfection</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                A saree is only as good as the blouse it is paired with. At House of Fashion, our master cutters have over a decade of experience designing and cutting custom blouses. We understand that every woman's body structure is unique, which is why we strictly follow personal measurements and individual layout blueprints rather than using generic templates.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                Whether you prefer the traditional look of a cotton lined silk blouse or the contemporary charm of a backless corset crop-top blouse, we provide expert advice on fabric selection, neck placement, and sleeve proportions to guarantee you feel comfortable and look absolute.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Stitching Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Blouse Pattern</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Normal Plain Blouse (No Lining)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹350</td>
                                            <td style={{ padding: '1rem' }}>2 - 3 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Cotton Lined Blouse</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹550</td>
                                            <td style={{ padding: '1rem' }}>3 - 4 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Princess Cut Blouse (Padded)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹850</td>
                                            <td style={{ padding: '1rem' }}>4 - 5 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>High Neck / Collar Neck</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹800</td>
                                            <td style={{ padding: '1rem' }}>4 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Measurements Taken</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Chest / Bust Size & Upper Chest circumference</li>
                                <li>Waist Circumference & Blouse Height length</li>
                                <li>Shoulder width & Armhole depth</li>
                                <li>Sleeve length & Sleeve opening diameter</li>
                                <li>Front neck depth & Back neck shape dimensions</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/blouse-designer.png" alt="Custom Designer Blouse Fitting" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Want a Custom Pattern?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>Our designer is ready to sketch a customized back neck layout for you.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Styles Catalog Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Popular Blouse Styles</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Explore our catalog of custom-fitted options stitched at our studio.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {blouseStyles.map((style, index) => (
                                <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: 'var(--theme-color)', marginBottom: '0.5rem' }}>{style.title}</h3>
                                        <p style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>Starting from {style.price}</p>
                                        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.6' }}>{style.desc}</p>
                                    </div>
                                    <Link href="/contact" style={{ color: 'var(--theme-color)', fontWeight: '600', marginTop: '1.5rem', fontSize: '0.9rem', display: 'inline-block' }}>Enquire Now &rarr;</Link>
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
