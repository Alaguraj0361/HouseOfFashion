import styles from "./WhyChooseUs.module.css";

const WhyChooseUs = () => {
    const reasons = [
        {
            number: "01",
            title: "Exclusively Ladies",
            desc: "Dedicated entirely to women's luxury fashion, ensuring specialized design mastery and styling.",
            svg: (
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
                    <path d="M3 20h18" />
                    <circle cx="12" cy="2" r="0.75" fill="url(#goldGradient)" />
                    <circle cx="2" cy="2" r="0.75" fill="url(#goldGradient)" />
                    <circle cx="22" cy="2" r="0.75" fill="url(#goldGradient)" />
                </svg>
            )
        },
        {
            number: "02",
            title: "Perfect Fit Guarantee",
            desc: "Meticulous contour tailoring that guarantees your bespoke outfit fits like a second skin.",
            svg: (
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v3" />
                    <path d="M9 5h6" />
                    <path d="M9 5l-2 7c0 0 1 1 5 1s5-1 5-1l-2-7" />
                    <path d="M8 12c-2 2-2 7-2 9h12c0-2 0-7-2-9" />
                    <path d="M12 21v2" />
                    <path d="M9 23h6" />
                    <path d="M5 16c2 0.5 4 1 7 0.5s5-1.5 7-1" strokeWidth="1" strokeDasharray="3 3" />
                </svg>
            )
        },
        {
            number: "03",
            title: "On-Time Delivery",
            desc: "We honor your schedule with absolute precision, delivering flawless creations on time.",
            svg: (
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 2h14" />
                    <path d="M5 22h14" />
                    <path d="M19 2l-7 10 7 10" />
                    <path d="M5 2l7 10-7 10" />
                    <line x1="12" y1="11" x2="12" y2="13" />
                    <circle cx="12" cy="17" r="1.2" fill="url(#goldGradient)" />
                    <circle cx="12" cy="7" r="1.2" fill="url(#goldGradient)" />
                </svg>
            )
        },
        {
            number: "04",
            title: "Premium Stitching",
            desc: "Exquisite hand-finished hems, durable linings, and robust detailing designed to last.",
            svg: (
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2L9.5 14.5" />
                    <circle cx="20.5" cy="3.5" r="0.5" fill="url(#goldGradient)" />
                    <path d="M20.5 3.5c-2 2-6-1-8 2s-1 6-4 6-5-3-5-3" strokeWidth="1" />
                    <path d="M2 17h6M12 17h10" strokeDasharray="3 3" />
                </svg>
            )
        }
    ];

    return (
        <section className={`section ${styles.section}`}>
            {/* Embedded Gold Gradient Defs */}
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D4AF37" />
                        <stop offset="30%" stopColor="#FFF2B2" />
                        <stop offset="70%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#B8901C" />
                    </linearGradient>
                </defs>
            </svg>

            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Why Choose Us</h2>
                    <div className="section-line"></div>
                </div>
                <div className={styles.grid}>
                    {reasons.map((item, index) => (
                        <div key={index} className={styles.card}>
                            {/* Giant Watermarked Background Number */}
                            <div className={styles.watermark}>{item.number}</div>
                            
                            {/* Icon Wrapper */}
                            <div className={styles.iconContainer}>
                                <div className={styles.iconRing}></div>
                                {item.svg}
                            </div>
                            
                            {/* Card Details */}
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
