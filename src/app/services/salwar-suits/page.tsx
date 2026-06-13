import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Custom Salwar Kameez & Chudidhar Stitching in Thoothukudi",
    description: "Get bespoke salwar suits, Anarkali gowns, Chudidhars, and palazzo sets tailored to perfection in Thoothukudi. Explore our styles, prices, and stitching guide.",
};

const salwarStyles = [
    { title: "Standard Salwar & Kameez Set", price: "₹700", desc: "Classic straight-cut long kurti paired with standard salwar and matching inner cotton lining." },
    { title: "Elegant Chudidhar Suit", price: "₹750", desc: "Body-fitting gathers chudidhar pants paired with matching collar neck kurti." },
    { title: "Pleated Patiala Salwar Suit", price: "₹950", desc: "Traditional pleated heavy Patiala pants paired with short kurti and matching dupatta border lace." },
    { title: "Trendy Palazzo & Straight Pant Set", price: "₹900", desc: "Contemporary flared palazzo trousers or ankle-length straight cigarette pants with designer side-slit kurti." },
    { title: "Grand Floor-Length Anarkali Suit", price: "₹1,400", desc: "Flowing circular flares with umbrella cuts, built-in bust pads, canvas styling, and heavy back dori drapes." },
    { title: "Collar Neck / Office wear Kurti", price: "₹350 onwards", desc: "Smart standalone kurtis with Chinese collar, high neck design, front buttons, and customized pockets." }
];

export default function SalwarSuitsPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }} className="animate-fade-in-up">
                {/* Hero Header */}
                <section className="subpage-hero" style={{ 
                    background: "linear-gradient(135deg, rgba(74, 14, 23, 0.85) 0%, rgba(18, 18, 18, 0.95) 100%), url('/images/salwar-designer.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className="container">
                        <span style={{ color: 'var(--primary-color)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600', fontSize: '0.9rem' }}>Bespoke Fit</span>
                        <h1>Salwar Suits & Chudidhars</h1>
                        <p>Custom tailored salwar kameez sets, Patialas, and Anarkali suits with ultimate comfort on WGC Road, Thoothukudi.</p>
                    </div>
                </section>

                {/* Content Details */}
                <section className="section container">
                    <div className="details-grid">
                        <div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--theme-color)', marginBottom: '1.5rem', fontFamily: 'var(--font-playfair)' }}>Elegance Meets Comfort</h2>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                A well-tailored salwar kameez is the perfect blend of traditional elegance and modern practicality. At House of Fashion, we specialize in stitching salwar suits that are customized to your comfort requirements. We ensure that the underarms, shoulders, and waist cuts are perfectly aligned so that you can move freely and sit comfortably throughout the day.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                                We offer a wide range of neck designs including V-neck, sweetheart neck, boat neck, Chinese collar, and back keyhole. We also provide various options for lining fabrics to ensure the dress remains breathable and keeps its shape after wash.
                            </p>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Stitching Price List</h3>
                            <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--primary-color)', color: 'var(--theme-color)', fontWeight: 'bold' }}>
                                            <th style={{ padding: '1rem' }}>Suit Pattern</th>
                                            <th style={{ padding: '1rem' }}>Stitching Cost</th>
                                            <th style={{ padding: '1rem' }}>Estimated Time Needed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Simple Kurti / Standalone Top</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹350</td>
                                            <td style={{ padding: '1rem' }}>2 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Chudidhar / Salwar Suit Set (with Lining)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹750</td>
                                            <td style={{ padding: '1rem' }}>3 - 4 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Patiala / Palazzo Suit Set</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹950</td>
                                            <td style={{ padding: '1rem' }}>4 Days</td>
                                        </tr>
                                        <tr style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '1rem' }}>Anarkali Suit (Floor Length)</td>
                                            <td style={{ padding: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>₹1,400</td>
                                            <td style={{ padding: '1rem' }}>5 - 7 Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-playfair)' }}>Measurements Taken</h3>
                            <ul style={{ paddingLeft: '1.5rem', lineHeight: '2', color: '#555', marginBottom: '3rem' }}>
                                <li>Shoulder width & Armhole depth</li>
                                <li>Bust size & Waist size at curves</li>
                                <li>Hip circumference & Kameez total height length</li>
                                <li>Pant waist size & Pant total height length</li>
                                <li>Sleeve length & Sleeve opening diameter</li>
                            </ul>
                        </div>

                        {/* Sidebar Image Frame */}
                        <div className="sidebar-container">
                            <div className="sidebar-frame">
                                <Image src="/images/salwar-designer.png" alt="Custom tailored Salwar Kameez Suit" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 35vw" />
                            </div>
                            <div className="glass-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
                                <h4 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Perfect Fit Guarantee</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1.5rem' }}>We store your measurements so you don't have to give them for subsequent bookings.</p>
                                <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>Book Consultation</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Salwar Styles Grid */}
                <section style={{ backgroundColor: 'var(--section-bg)', padding: '6rem 0' }}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 className="section-title">Salwar Styles & Patterns</h2>
                            <div className="section-line"></div>
                            <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>Browse traditional and modern salwar chudidhar styles customized at our boutique.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                            {salwarStyles.map((style, index) => (
                                <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.4rem', color: 'var(--theme-color)', marginBottom: '0.5rem' }}>{style.title}</h3>
                                        <p style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>Starting from {style.price}</p>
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
