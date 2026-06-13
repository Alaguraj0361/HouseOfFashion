import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Ladies Dress Alteration Shop in Thoothukudi | Fit Adjustments",
    description: "Get professional ladies dress alterations, blouse resizing, zipper replacements, and sleeve adjustments in Thoothukudi. Check rates and turnarounds.",
};

const alterationServicesList = [
    { title: "Blouse Resizing & Cup Adjustment", price: "₹200 - ₹350", desc: "Resizing chest borders, adjusting padded cup alignments, or altering shoulder straps for a snug fit." },
    { title: "Kurti / Salwar Fitting", price: "₹150 - ₹250", desc: "Taking in or loosening side seams on kurtis and suits, and adjusting armhole lines." },
    { title: "Dress / Skirt Length Alteration", price: "₹100 - ₹200", desc: "Shortening or lengthening hem edges for skirts, maxis, and gowns with matching seam finishes." },
    { title: "Zipper & Hook Replacement", price: "₹100 onwards", desc: "Replacing broken zippers with premium YKK metal/invisible zippers, and sewing new hooks/eye tracks." },
    { title: "Adding Designer Borders & Laces", price: "₹250 onwards", desc: "Decorating simple necklines and sleeve hems with custom-sourced designer borders, sequins, and lace trims." }
];

export default function AlterationsRefittingPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/about-studio-new.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Fast & Reliable Fit</span>
                        <h1>Alterations & Refitting</h1>
                        <p>Give your favorite outfits a second lease on life with professional resizing and hook/zip repairs in Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Breathe New Life Into Your Wardrobe</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                A bad fit can ruin even the most beautiful designer outfit. Whether it is a readymade suit you bought online or a wedding saree blouse that has become too snug over time, our boutique on WGC Road offers professional alteration services. We examine the construction of the dress and carefully open seam threads without causing damage to the fabric.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We replace broken zippers with durable invisible YKK zippers, fix hook-and-eye alignments, shorten hemlines, and adjust shoulder widths. We also offer restructuring services where we can add matching side panels or designer laces to increase sizes beautifully.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Alteration Charges List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Alteration Work</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Turnaround Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Simple Kurti Side Fitting</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹150</td>
                                            <td style={{ padding: '1rem' }}>24 Hours</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Blouse Resizing / Dori Fitting</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹250</td>
                                            <td style={{ padding: '1rem' }}>1 - 2 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Invisible Zip Replacement</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹150</td>
                                            <td style={{ padding: '1rem' }}>24 Hours</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Grand Gown Length & Flare Shortening</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹300 - ₹500</td>
                                            <td style={{ padding: '1rem' }}>2 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>What We Do Best</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Clean thread stripping that leaves no stitch marks or fabric tears.</li>
                                <li>Using matching color threads and lining materials during adjustments.</li>
                                <li>Seamless integration of YKK zippers and heavy hooks.</li>
                                <li>Professional side panel adjustments using coordinated panels for resizing.</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/about-studio-new.png" alt="Ladies Dress Alteration Tailor Studio" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Urgent Alterations?</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>We offer 24-hour express alterations for wedding guest dresses and urgent fittings.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Alteration Services Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Alteration Services</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Browse standard alteration and resizing jobs processed at our boutique.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {alterationServicesList.map((style, index) => (
                                <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: 'var(--theme-color)', marginBottom: '0.5rem' }}>{style.title}</h3>
                                        <p style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>{style.price}</p>
                                        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.6' }}>{style.desc}</p>
                                    </div>
                                    <Link href="/contact" style={{ color: 'var(--theme-color)', fontWeight: '600', marginTop: '1.5rem', fontSize: '0.9rem', display: 'inline-block' }}>Enquire Fitting &rarr;</Link>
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
