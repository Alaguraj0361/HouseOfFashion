import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

const aariDetails = [
    { title: "Standard Aari", price: "₹1,500 - ₹3,000", desc: "Elegant thread work with minimal beads. Perfect for simple silk sarees.", img: "/images/aari-1.png" },
    { title: "Grand Bridal", price: "₹5,000 - ₹15,000", desc: "Heavy zardosi, stone work, and intricate motifs for weddings.", img: "/images/blouse-1.png" },
    { title: "3D Embroidery", price: "₹3,500 onwards", desc: "Modern 3D flower and embossed techniques.", img: "/images/blouse-2.png" },
    { title: "Cutwork Designs", price: "₹2,500 onwards", desc: "Stylish cutwork backs and sleeves.", img: "/images/aari-1.png" },
];

export default function AariPage() {
    return (
        <>
            <Navbar />
            <main className="section container" style={{ marginTop: '80px', minHeight: '60vh' }}>
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <h1 className="section-title">Aari & Maggam Work</h1>
                    <div className="section-line"></div>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666' }}>
                        Transform your blouse into a piece of art. Our specialized in-house artists create
                        stunning hand embroidery designs customized to your saree and occasion.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {aariDetails.map((item, index) => (
                        <div key={index} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}>
                            <div style={{ position: 'relative', height: '300px', width: '100%' }}>
                                <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#333' }}>{item.title}</h3>
                                <p style={{ color: '#D4AF37', fontWeight: '700', fontSize: '1.2rem', marginBottom: '1rem' }}>{item.price}</p>
                                <p style={{ color: '#666', lineHeight: '1.6' }}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
