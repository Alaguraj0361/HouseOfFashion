import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import styles from "./services.module.css";

export const metadata = {
    title: "Our Services | House of Fashion - Custom Tailoring & Aari Work",
    description: "Explore our premium fashion services including Designer Blouses, Bridal Aari Work, Custom Lehengas, and Bespoke Salwar Suits tailored to perfection.",
};

const serviceDetails = [
    {
        title: "Designer Blouses",
        description: "Your saree is incomplete without a blouse that fits like a second skin. We specialize in contemporary to traditional blouse stitching, ensuring every cut enhances your silhouette.",
        image: "/images/service-blouse.png",
        features: [
            "Precision Padding & Cup Integration",
            "Exclusive Neckline & Back Designs",
            "Premium Interlining for Longevity",
            "Silk, Velvet, and Brocade Specialization"
        ]
    },
    {
        title: "Aari & Hand Embroidery",
        description: "Transform your garments into pieces of art. Our artisans bring decades of experience in the traditional art of Aari and Maggam work, using the finest threads, stones, and beads.",
        image: "/images/aari-bridal.png",
        features: [
            "Bridal Maggam Work",
            "Intricate Zardosi Designs",
            "Handmade Cut-work Patterns",
            "Stone, Pearl, and Bead Embellishments"
        ]
    },
    {
        title: "Custom Bridal Lehengas",
        description: "Walk down the aisle in a masterpiece designed just for you. From fabric selection to the final trail, we ensure your wedding ensemble is as unique as your love story.",
        image: "/images/gown-1.png",
        features: [
            "Personalized Design Consultations",
            "Heavy Hand-Embroidered Borders",
            "Custom Volume & Can-can Layouts",
            "Coordinated Dupatta & Accessory Styling"
        ]
    },
    {
        title: "Salwar & Chudidhars",
        description: "Elegance meets everyday comfort. Whether it's pathani suits, anarkalis, or official office wear, we provide custom tailoring that stands out in any crowd.",
        image: "/images/service-chudidhar.png",
        features: [
            "Modern & Traditional Silhouettes",
            "Comfort-Fit Lining Options",
            "Custom Neck & Sleeve Designs",
            "Fast 3-Day Turnaround Available"
        ]
    }
];

export default function ServicesPage() {
    return (
        <>
            <Navbar />
            <main>
                <header className={styles.hero}>
                    <div className="container">
                        <h1>Our Mastery</h1>
                        <p>Where Heritage Artistry Meets Contemporary Fashion</p>
                    </div>
                </header>

                <section className={`container ${styles.intro}`}>
                    <h2 className="section-title">Bespoke Tailoring Excellence</h2>
                    <div className="section-line"></div>
                    <p>
                        At House of Fashion, we believe that every garment should tell a story. 
                        Our team of master tailors and skilled artisans work in harmony to 
                        bring your vision to life with unparalleled precision and care.
                    </p>
                </section>

                <section className={styles.gridSection}>
                    <div className="container section">
                        <div className={styles.servicesGrid}>
                            {serviceDetails.map((service, index) => (
                                <div key={index} className={styles.serviceItem}>
                                    <div className={styles.imageWrapper}>
                                        <Image 
                                            src={service.image} 
                                            alt={service.title} 
                                            fill 
                                            className={styles.image}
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
                                        <Link href="/contact" className="btn btn-primary">Book Consultation</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--secondary-color)', color: '#fff' }}>
                    <div className="container text-center">
                        <h2 style={{ color: 'var(--primary-color)' }}>Ready to Create Your Masterpiece?</h2>
                        <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>Visit our studio for a personalized design session with our experts.</p>
                        <Link href="/contact" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>Get in Touch Now</Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
