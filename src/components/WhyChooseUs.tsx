import styles from "./WhyChooseUs.module.css";

const WhyChooseUs = () => {
    const reasons = [
        { icon: "✨", title: "Exclusively Ladies", desc: "We focus 100% on women's fashion, ensuring specialized expertise." },
        { icon: "👗", title: "Perfect Fit Guarantee", desc: "Our precise measurements ensure your outfit fits like a second skin." },
        { icon: "⏳", title: "On-Time Delivery", desc: "We value your time and adhere strictly to delivery schedules." },
        { icon: "🧵", title: "Premium Stitching", desc: "High-quality lining and finishing that lasts." }
    ];

    return (
        <section className={`section ${styles.section}`}>
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Why Choose Us</h2>
                    <div className="section-line"></div>
                </div>
                <div className={styles.grid}>
                    {reasons.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{item.icon}</div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
