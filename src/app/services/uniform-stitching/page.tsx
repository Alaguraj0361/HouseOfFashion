import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "School & College Uniform Stitching in Thoothukudi | Sizing & Rates",
    description: "Get neat and sturdy school and college uniforms stitched in Thoothukudi. We specialize in salwar-shawl sets, shirts, skirts, and blazers with fast turnaround.",
};

const uniformStyles = [
    { title: "Standard Salwar & Shawl Set", price: "₹950", desc: "Top, pant, and matching shawl stitched with reinforced double seams. Perfect for middle and high school girls." },
    { title: "Uniform Shirt & Skirt / Pant Set", price: "₹800", desc: "Crisp collared shirts with box pleated skirts or straight pants, stitched with durable buttoning structures." },
    { title: "Uniform Blazer & Waistcoat", price: "₹1,200 onwards", desc: "Formal school or college blazers with neat chest pockets, inner lining, and standard shoulder padding." },
    { title: "Pre-School Frock & Bloomers Set", price: "₹600", desc: "Comfortable pre-school uniform frocks with broad pleats, back ties, and elastic bloomers pants." }
];

export default function UniformStitchingPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/uniform-shawl-set.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Durable & Neat Fit</span>
                        <h1>School & College Uniforms</h1>
                        <p>sturdy school and college salwar sets, blazers, and skirts stitched with absolute precision in Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Durable Stitching For Active School Days</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                School and college uniforms undergo high wear and tear daily. At House of Fashion, we focus on stitching uniforms that are not only perfectly fitted but also highly durable. We utilize double-lock stitching on armholes, crotches, and side seams to ensure they withstand daily play, running, and weekly washing.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We are familiar with the specific uniform patterns, colors, and styling rules of leading schools and colleges in Thoothukudi (such as St. Mary's, Holy Cross, BMC, and local government institutions). We ensure that collars are stiff, loops are aligned, and pleats are crisp.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Uniform Stitching Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Uniform Set</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Pre-School / Primary Frock</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹600</td>
                                            <td style={{ padding: '1rem' }}>3 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Uniform Shirt & Skirt (Set)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹800</td>
                                            <td style={{ padding: '1rem' }}>3 - 4 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Salwar & Shawl Set (with Lining)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹950</td>
                                            <td style={{ padding: '1rem' }}>4 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Uniform Blazer / Suit Coat</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹1,650</td>
                                            <td style={{ padding: '1rem' }}>5 - 7 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>What Makes Our Uniforms Superior?</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Use of heavy-duty threads and double-lock seams to prevent splits.</li>
                                <li>Crisp and durable collar stiffeners that hold shape after multiple hot washes.</li>
                                <li>Strong, deep fabric pockets designed for daily school essentials (pens, ID cards).</li>
                                <li>Adjustable waist side loops for skirts and trousers.</li>
                                <li>Special bulk discounts for parent groups or school boards.</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/uniform-coat-set.png" alt="School Girls Uniform Stitching" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Group Booking?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>Stitch for multiple siblings or friends together to qualify for special rates.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Uniform Styles Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Uniform Categories</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Explore school and college uniform options customized at our boutique.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {uniformStyles.map((style, index) => (
                                <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: 'var(--theme-color)', marginBottom: '0.5rem' }}>{style.title}</h3>
                                        <p style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>Starting from {style.price}</p>
                                        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.6' }}>{style.desc}</p>
                                    </div>
                                    <Link href="/contact" style={{ color: 'var(--theme-color)', fontWeight: '600', marginTop: '1.5rem', fontSize: '0.9rem', display: 'inline-block' }}>Enquire Rates &rarr;</Link>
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
