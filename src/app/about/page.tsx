import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import styles from "./about.module.css";

export const metadata = {
    title: "About Us | House of Fashion - Premium Ladies Boutique in Thoothukudi",
    description: "Learn about the heritage of House of Fashion in Thoothukudi. We are dedicated to traditional craftsmanship, perfect fits, and custom ladies tailoring.",
};

const values = [
    { icon: "✨", title: "Exclusively Ladies", desc: "We focus 100% on women's fashion, ensuring specialized tailoring and precise cuts." },
    { icon: "🧵", title: "Traditional Handwork", desc: "We preserve classic Aari, Maggam, and hand embroidery techniques with modern silhouettes." },
    { icon: "🤝", title: "Perfect Fit Promise", desc: "Your absolute satisfaction is our priority, ensuring comfort and elegance in every stitch." }
];

export default function About() {
    return (
        <>
            <Navbar />
            <main className="animate-fade-in">
                <header className={styles.hero}>
                    <div className="container">
                        <h1>Our Legacy</h1>
                        <p style={{ fontSize: '1.4rem', letterSpacing: '2px' }}>A Decade of Bespoke Elegance in Thoothukudi</p>
                    </div>
                </header>

                <section className={`container ${styles.story}`}>
                    <div className={styles.storyContent}>
                        <h2>Crafting Dreams Into Reality</h2>
                        <p>
                            Established in 2015, <strong>House of Fashion</strong> was born out of a passion to redefine the ladies' tailoring experience in Thoothukudi. We set out to create a sanctuary where heritage Indian needlework meets contemporary design.
                        </p>
                        <p>
                            In an era of generic mass production, we remain committed to slow, intentional craftsmanship. From our boutique on WGC Road, our master tailors and artisans craft customized dresses that feel like a second skin.
                        </p>
                        <p>
                            Every garment that leaves our studio is a testament to our quality checks and design expertise. We don't just stitch clothes; we craft confidence for your most cherished occasions.
                        </p>
                    </div>
                    <div className={styles.storyImageWrapper}>
                        <Image 
                            src="/images/about-studio-new.png" 
                            alt="Fashion Boutique Showroom in Thoothukudi" 
                            fill 
                            style={{ objectFit: 'cover' }}
                            sizes="(max-width: 900px) 100vw, 50vw"
                        />
                    </div>
                </section>

                <section className={styles.processSection}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '5rem' }}>
                            <h2 className="section-title">The Art of Creation</h2>
                            <div className="section-line"></div>
                            <p style={{ color: '#555', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
                                A dedicated step-by-step journey from a simple design sketch to a custom tailoring masterpiece.
                            </p>
                        </div>

                        <div className={styles.processContainer}>
                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/hero-bg-new.png" alt="Consultation & Designing" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 25vw" />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>01</span>
                                    <h3>The Blueprint</h3>
                                    <p>Everything starts with a design discussion. We sketch your ideas, select the perfect fabrics, and plan cuts customized to your body type and preferences.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/salwar-designer.png" alt="Precise Measurement" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 25vw" />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>02</span>
                                    <h3>The Precision</h3>
                                    <p>Our master tailors mark and cut fabrics with meticulous precision. We double-check all measurements to ensure the final drape is absolutely flawless.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/blouse-designer.png" alt="Intricate Hand Embroidery" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 25vw" />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>03</span>
                                    <h3>The Transformation</h3>
                                    <p>This is where the magic happens. Experienced artisans work on delicate sewing, linings, and hand embroidery to transform fabrics into your dream outfit.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/aari-bridal-new.png" alt="Quality Check & Reveal" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 25vw" />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>04</span>
                                    <h3>The Reveal</h3>
                                    <p>After rigorous quality checks and final pressing, your dress is ready for trial. We ensure every hook, bead, and seam is in absolute perfection before handover.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={`container ${styles.valuesSection}`}>
                    <div className="text-center">
                        <h2 className="section-title">Why We Stand Out</h2>
                        <div className="section-line"></div>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((v, i) => (
                            <div key={i} className={`${styles.valueCard} glass-card`} id={`value-${i}`}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--section-bg)' }}>
                    <div className="container flex items-center justify-between" style={{ flexWrap: 'wrap', gap: '3rem' }}>
                        <div style={{ flex: '1', minWidth: '320px' }}>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Visit Our Studio</h2>
                            <p style={{ color: '#555', marginBottom: '2rem', fontSize: '1.1rem' }}>Experience our custom fabric collection and tailoring consults first-hand. Drop by to design your dream dress.</p>
                            <div style={{ fontSize: '1.15rem', fontWeight: '500', lineHeight: '2' }}>
                                <p>📍 Plot No. 45, WGC Road, Opp. Cathedral Church, Thoothukudi, Tamil Nadu - 628002</p>
                                <p>📞 +91 98765 43210</p>
                            </div>
                        </div>
                        <div style={{ flex: '1', minWidth: '320px', height: '350px', position: 'relative', borderRadius: '15px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                           <Image src="/images/about-studio-new.png" alt="House of Fashion Boutique in Thoothukudi" fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 50vw" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
