import Image from "next/image";
import styles from "./Services.module.css";

const services = [
    {
        title: "Designer Blouses",
        description: "Intricate embroidery, perfect cuts, and styles that complement your saree perfectly.",
        image: "/images/service-blouse.png"
    },
    {
        title: "Custom Chudidhars",
        description: "From Anarkalis to Patialas, we tailor suits that define elegance and comfort.",
        image: "/images/service-chudidhar.png"
    },
    {
        title: "Gowns & Dresses",
        description: "Western and Indo-western gowns tailored for your special evenings and parties.",
        image: "/images/service-gown.png"
    }
];

const Services = () => {
    return (
        <section id="services" className={`section ${styles.servicesSection}`}>
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Our Expertise</h2>
                    <div className="section-line"></div>
                    <p className={styles.introText}>
                        We specialize in creating bespoke garments that celebrate womanhood.
                        Every stitch is a promise of quality and perfection.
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
                                />
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardDesc}>{service.description}</p>
                                <button className={styles.linkBtn}>Learn More &rarr;</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
