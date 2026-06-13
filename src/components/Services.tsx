import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.css";

const services = [
    {
        title: "Designer Blouses",
        description: "Intricate designer neck cuts, perfect prince-cut pads, and custom patterns that complement your luxury sarees.",
        image: "/images/blouse-designer.png"
    },
    {
        title: "Custom Chudidhars",
        description: "Traditional Punjabi salwar kameez, modern palazzo sets, and elegant Anarkalis tailored for style and comfort.",
        image: "/images/salwar-designer.png"
    },
    {
        title: "Gowns & Indo-Western",
        description: "Bespoke evening drapes, wedding reception gowns, and designer frocks tailored for special celebrations.",
        image: "/images/gown-reception.png"
    }
];

const Services = () => {
    return (
        <section id="services" className={`section ${styles.servicesSection}`}>
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Our Stitching Expertise</h2>
                    <div className="section-line"></div>
                    <p className={styles.introText}>
                        We specialize in bespoke ladies' tailoring. Every stitch is crafted with meticulous precision to guarantee a flawless, comfortable fit.
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className={styles.cardImage}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    priority={index === 0}
                                />
                            </div>
                            
                            <div className={styles.outerFrame}></div>
                            <div className={styles.innerFrame}></div>
                            
                            <div className={styles.cardContent}>
                                <div className={styles.headerArea}>
                                    <span className={styles.number}>0{index + 1}</span>
                                    <h3 className={styles.cardTitle}>{service.title}</h3>
                                    <div className={styles.divider}></div>
                                </div>
                                <div className={styles.expandedContent}>
                                    <p className={styles.cardDesc}>{service.description}</p>
                                    <Link href="/services" className={styles.linkBtn}>
                                        <span>Learn More</span>
                                        <span className={styles.arrow}>&rarr;</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
