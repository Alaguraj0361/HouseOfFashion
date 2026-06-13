import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Kids Traditional Dress Tailor in Thoothukudi | Pattu Pavadai Rates",
    description: "Get custom kids traditional wear, silk pattu pavadais, and layered birthday frocks stitched in Thoothukudi. Soft inner linings, custom sizes, and pricing guide.",
};

const kidsStyles = [
    { title: "Traditional Silk Pattu Pavadai", price: "₹900", desc: "Classic South Indian silk skirt and top set, stitched with soft cotton linings and custom hook adjusters." },
    { title: "Layered Tulle Birthday Frock", price: "₹700 onwards", desc: "Grand multi-layered net and satin birthday gowns with customized soft mesh linings to protect sensitive skin." },
    { title: "Ethnic Dhoti & Shirt Set", price: "₹600", desc: "Cute matching ethnic cotton dhoti and shirt sets for boys' naming ceremonies and festivals." },
    { title: "Matching Sibling Outfits", price: "Custom Rates", desc: "Coordinated fabrics and color combinations stitched for siblings, ideal for birthday events and weddings." },
    { title: "Custom Baby Frocks & Rompers", price: "₹500 onwards", desc: "Comfortable soft cotton frocks with adjustable sizing features for toddlers and infants." }
];

export default function KidsTraditionalPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/kids-wear-new.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Little Royalty</span>
                        <h1>Kids Wear & Frocks</h1>
                        <p>Custom traditional silk pavadais and gorgeous birthday frocks with kids-friendly linings in Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Soft Fabrics, Happy Smiles</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                Children's skin is extremely delicate, and clothing should be as comfortable as it is beautiful. At House of Fashion, we specialize in stitching kids ethnic wear and party dresses using only the softest cotton inner linings. We ensure all inner seams are neatly covered (overlocked or piping finished) so that there are no itchy edges or threads scratching your child.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We stitch a variety of styles including South Indian silk pattu pavadais, layered net birthday frocks, and casual cotton ethnic wear. We also add smart adjustment margins inside the seams so that the dress can be easily resized as your child grows.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Stitching Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Dress Pattern</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Pattu Pavadai (Skirt & Top Set)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹900</td>
                                            <td style={{ padding: '1rem' }}>3 - 5 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Simple Cotton Frock</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹500</td>
                                            <td style={{ padding: '1rem' }}>2 - 3 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Layered Net Birthday Gown</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹800+</td>
                                            <td style={{ padding: '1rem' }}>5 - 7 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Matching Sibling Outfits Set</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>Custom Rate</td>
                                            <td style={{ padding: '1rem' }}>7 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Child-Safe Stitching Standards</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Strictly 100% breathable cotton inner linings for all children wear.</li>
                                <li>Fully covered inner seams to eliminate skin itchiness.</li>
                                <li>Use of soft elastic bands and premium YKK round plastic zips.</li>
                                <li>Smart seam allowances (extra 2 inches inside) for future size expansion.</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/kids-wear-new.png" alt="Kids Silk Pavadai Tailor" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Birthday Coming Up?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>We stitch custom themed gowns. Drop by with your concept ideas.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Kids Styles Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Kids Wear Collections</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Browse traditional and modern kidswear styles customized at our boutique.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {kidsStyles.map((style, index) => (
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
