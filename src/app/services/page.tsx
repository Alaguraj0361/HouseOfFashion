import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import styles from "./services.module.css";

export const metadata = {
    title: "Best Ladies Tailoring Services in Thoothukudi | Blouse, Aari & Gown Stitching",
    description: "Explore our premium custom tailoring services for ladies in Thoothukudi. We specialize in designer blouses, bridal Aari embroidery, custom lehengas, Anarkali suits, Western gowns, kidswear, and school uniforms with a perfect fit guarantee.",
};

const serviceDetails = [
    {
        title: "Designer Blouses",
        slug: "designer-blouses",
        description: "Your saree is incomplete without a perfectly tailored blouse. Our expert tailors in Thoothukudi specialize in stitching all styles of blouses including prince cut, padded, high neck, keyhole neck, and designer patterns tailored to your exact measurements.",
        image: "/images/blouse-designer.png",
        features: [
            "Precision Padding & Perfect Cups Integration",
            "Exclusive Neckline, Back & Sleeve Designs",
            "Premium Interlining & Piping Finish for Durability",
            "Silk, Velvet, Cotton, and Brocade Specialization"
        ]
    },
    {
        title: "Aari & Maggam Embroidery",
        slug: "aari-embroidery",
        description: "Transform your garments into exquisite works of art. Our highly skilled in-house embroidery artisans bring your vision to life using traditional hand needlework, gold threads (zardosi), kundan stone, and beads.",
        image: "/images/aari-bridal-new.png",
        features: [
            "Bridal Maggam Work Blouses",
            "Intricate Zardosi & Stone Designs",
            "Handmade Cut-work Patterns & Sleeves",
            "Custom Motifs (Peacocks, Elephants, Flowers)"
        ]
    },
    {
        title: "Designer Salwar Suits & Chudidhars",
        slug: "salwar-suits",
        description: "Get custom-fit traditional and modern Punjabi suits, Chudidhars, Patialas, and Anarkali suits. We design everyday office wear, casual wear, and wedding event suits that offer ultimate comfort without sacrificing style.",
        image: "/images/salwar-designer.png",
        features: [
            "Modern & Traditional Silhouettes",
            "Comfort-Fit Quality Lining Options",
            "Palazzo Sets, Straight Pants & Patiala Salwars",
            "Exclusive Neck & Sleeve Designs"
        ]
    },
    {
        title: "Custom Bridal Lehengas",
        slug: "bridal-lehengas",
        description: "Walk down the aisle with confidence in a custom-tailored bridal lehenga that represents your personal style. We handle everything from pattern sizing, fabric consultations, heavy canvas layout, to the final trial details.",
        image: "/images/lehenga-bridal.png",
        features: [
            "Personalized One-on-One Design Consultations",
            "Heavy Hand-Embroidered Borders & Pleats",
            "Double Canvas (Can-can) Layouts for Beautiful Volume",
            "Coordinated Dupatta & Accessory Bordering"
        ]
    },
    {
        title: "Western Gowns & Reception Wear",
        slug: "evening-gowns",
        description: "Look breathtaking at receptions and parties with our custom stitched gowns and western wear. We custom drape satin, silk, and net fabrics into high-end dresses, jumpsuits, and evening frocks.",
        image: "/images/gown-reception.png",
        features: [
            "Sleek Modern Evening Gowns & Maxis",
            "Indo-Western Fusion Drapes",
            "Couture Draping & Tailoring Precision",
            "Backless, Off-Shoulder, and Corset Options"
        ]
    },
    {
        title: "Kids Traditional & Frocks",
        slug: "kids-traditional",
        description: "Dress your little ones in comfort and traditional grace. We stitch premium kids' pattu pavadais, custom birthday frocks, sibling-matching designer sets, and ethnic wear using kids-friendly soft fabrics.",
        image: "/images/kids-wear-new.png",
        features: [
            "Traditional Silk Pattu Pavadais",
            "Premium Birthday Layered Frocks",
            "Soft inner linings for sensitive skin",
            "Matching designer headbands & accessories"
        ]
    },
    {
        title: "Uniform Stitching Services",
        slug: "uniform-stitching",
        description: "We are trusted by parents in Thoothukudi for stitching premium quality school and college uniforms. We provide perfectly sized uniform sets including salwar-shawl sets, shirts, skirts, and coats that look neat and stand up to daily play.",
        image: "/images/chudi-1.png",
        features: [
            "Standard School & College Salwar Shawl Sets",
            "Neatly Stitched Uniform Shirts, Skirts & Blazers",
            "Sturdy stitching & reinforced seams for active wear",
            "Bulk booking and school-specific pattern matching"
        ]
    },
    {
        title: "Alterations & Perfect Fit Adjustments",
        slug: "alterations-refitting",
        description: "Have an outfit that doesn't fit quite right? Bring it to our Thoothukudi boutique! We offer resizing, sleeve adjustments, length adjustments, zipper replacements, and reshaping for all types of ladies' wear.",
        image: "/images/about-studio-new.png",
        features: [
            "Quick and professional alteration turnarounds",
            "Resizing of readymade dresses & blouses",
            "Zipper replacement and hook alignment",
            "Adding borders, laces, and minor updates"
        ]
    }
];

export default function ServicesPage() {
    return (
        <>
            <Navbar />
            <main>
                <header className={`${styles.hero} animate-fade-in`}>
                    <div className="container">
                        <h1>Our Tailoring Art</h1>
                        <p>Where Heritage Artistry Meets Contemporary Fashion in Thoothukudi</p>
                    </div>
                </header>

                <section className={`container ${styles.intro}`}>
                    <h2 className="section-title">Bespoke Tailoring Excellence</h2>
                    <div className="section-line"></div>
                    <p style={{ fontSize: '1.15rem', color: '#555', lineHeight: '1.8' }}>
                        At House of Fashion, we believe that every lady deserves garments that fit flawlessly and express her individuality. 
                        Our team of master cutters, tailors, and embroidery designers work in harmony to 
                        bring your fashion dreams to life with utmost care and attention to detail.
                    </p>
                </section>

                <section className={styles.gridSection}>
                    <div className="container section">
                        <div className={styles.servicesGrid}>
                            {serviceDetails.map((service, index) => (
                                <div key={index} className={`${styles.serviceItem} glass-card`}>
                                    <div className={styles.imageWrapper}>
                                        <Image 
                                            src={service.image} 
                                            alt={service.title} 
                                            fill 
                                            className={styles.image}
                                            sizes="(max-width: 992px) 100vw, 50vw"
                                        />
                                    </div>
                                    <div className={styles.content}>
                                        <h2>{service.title}</h2>
                                        <p>{service.description}</p>
                                        <ul className={styles.features}>
                                            {service.features.map((feat, fIdx) => (
                                                <li key={fIdx}>{feat}</li>
                                            ))}
                                        </ul>
                                        <Link href={`/services/${service.slug}`} className="btn btn-primary">View Designs & Rates &rarr;</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--theme-dark)', color: '#fff', textAlign: 'center' }}>
                    <div className="container">
                        <h2 style={{ color: 'var(--primary-color)', fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Create Your Custom Masterpiece?</h2>
                        <p style={{ marginBottom: '2.5rem', fontSize: '1.25rem', color: 'rgba(255,255,255,0.85)', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
                            Visit our boutique studio on WGC Road in Thoothukudi for a personalized design consultation with our fashion experts.
                        </p>
                        <Link href="/contact" className="btn btn-primary" style={{ padding: '1rem 3.5rem' }}>Get in Touch Now</Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
