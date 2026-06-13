import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import styles from "./about.module.css";

export const metadata = {
    title: "About Us | House of Fashion - Our Legacy & Craftsmanship",
    description: "Discover the story of House of Fashion, our commitment to traditional craftsmanship, and the journey of creating bespoke fashion since 2010.",
};

const values = [
    { icon: "✨", title: "Authenticity", desc: "We preserve traditional aari and hand embroidery techniques with modern designs." },
    { icon: "🧵", title: "Precision", desc: "Every stitch is placed with calculated care, ensuring durability and style." },
    { icon: "🤝", title: "Commitment", desc: "Your satisfaction is our priority, from the first sketch to the final wear." }
];

export default function About() {
    return (
        <>
            <Navbar />
            <main>
                <header className={styles.hero}>
                    <div className="container">
                        <h1>Our Legacy</h1>
                        <p style={{ fontSize: '1.5rem', letterSpacing: '2px' }}>A Decade of Elegance and Artistry</p>
                    </div>
                </header>

                <section className={`container ${styles.story}`}>
                    <div className={styles.storyContent}>
                        <h2>Crafting Dreams Into Reality</h2>
                        <p>
                            Founded in 2010, <strong>House of Fashion</strong> was born out of a passion for 
                            redefining the traditional tailoring experience for the modern woman. 
                        </p>
                        <p>
                            In an era of fast fashion, we chose the path of slow, intentional craftsmanship. 
                            Our studio is a sanctuary where heritage needlework meets contemporary silhouettes. 
                            What started as a small boutique has grown into a destination for women who 
                            value quality, fit, and the timeless beauty of hand-embroidery.
                        </p>
                        <p>
                            Every garment that leaves our atelier is a testament to our artisans&apos; 
                            dedication. We don&apos;t just stitch clothes; we craft confidence.
                        </p>
                    </div>
                    <div className={styles.storyImageWrapper}>
                        <Image 
                            src="/images/about-story.png" 
                            alt="Fashion Craftsmanship" 
                            fill 
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                </section>

                <section className={styles.processSection}>
                    <div className="container">
                        <div className="text-center" style={{ marginBottom: '6rem' }}>
                            <h2 className="section-title">The Art of Creation</h2>
                            <div className="section-line"></div>
                            <p style={{ color: '#666', maxWidth: '700px', margin: '0 auto' }}>
                                A journey from a simple thread to a timeless masterpiece.
                            </p>
                        </div>

                        <div className={styles.processContainer}>
                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/process-1.png" alt="Consultation" fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>01</span>
                                    <h3>The Blueprint</h3>
                                    <p>Everything starts with a conversation. We sketch your ideas, select the perfect fabrics, and create a unique blueprint tailored to your style and occasion.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/service-chudidhar.png" alt="Measurement" fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>02</span>
                                    <h3>The Precision</h3>
                                    <p>Our master tailors translate designs into reality with surgical precision. Every measurement is double-checked to ensure the final garment feels like a second skin.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/process-3.png" alt="Crafting" fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>03</span>
                                    <h3>The Transformation</h3>
                                    <p>This is where the magic happens. Hundreds of hours of needlework, hand embroidery, and stitching come together to create a one-of-a-kind piece of art.</p>
                                </div>
                            </div>

                            <div className={styles.processItem}>
                                <div className={styles.processImage}>
                                    <Image src="/images/aari-bridal.png" alt="Delivery" fill style={{ objectFit: 'cover' }} />
                                </div>
                                <div className={styles.processCard}>
                                    <span className={styles.stepNumberBig}>04</span>
                                    <h3>The Reveal</h3>
                                    <p>After rigorous quality checks and a final trial, your masterpiece is ready. We ensure every detail is perfect before it leaves our studio for your big day.</p>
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
                            <div key={i} className={styles.valueCard} id={`value-${i}`}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--section-bg)' }}>
                    <div className="container flex items-center justify-between" style={{ flexWrap: 'wrap', gap: '2rem' }}>
                        <div style={{ flex: '1', minWidth: '300px' }}>
                            <h2 style={{ fontSize: '2.5rem' }}>Visit Our Studio</h2>
                            <p style={{ color: '#666', marginBottom: '1.5rem' }}>Experience our craftsmanship first-hand. Meet our designers for a personal consultation.</p>
                            <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                                <p>📍 MG Road, Chennai, Tamil Nadu</p>
                                <p>📞 +91 98765 43210</p>
                            </div>
                        </div>
                        <div style={{ flex: '1', minWidth: '300px', height: '300px', position: 'relative', borderRadius: '15px', overflow: 'hidden' }}>
                           <Image src="/images/hero-bg.png" alt="Studio" fill style={{ objectFit: 'cover' }} />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
