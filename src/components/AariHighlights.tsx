import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./AariHighlights.module.css";

const aariHighlights = [
    { 
        id: 1, 
        romanNum: "I",
        title: "Grand Bridal Aari", 
        image: "/images/aari-bridal-heavy-1.png", 
        desc: "Intricate hand-stitched gold beadwork and royal zardosi embroidery for your big day." 
    },
    { 
        id: 2, 
        romanNum: "II",
        title: "Designer Blouses", 
        image: "/images/blouse-designer.png", 
        desc: "Modern boutique pattern cuts, perfect prince linings, and custom piping." 
    },
    { 
        id: 3, 
        romanNum: "III",
        title: "Maggam Zardosi", 
        image: "/images/aari-floral-kundan-1.png", 
        desc: "Royal traditional thread motifs, stone works, and detailed kundan embellishments." 
    },
];

const AariHighlights = () => {
    return (
        <section className={`section ${styles.container}`}>
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Aari & Embroidery Art</h2>
                    <div className="section-line"></div>
                    <p className={styles.intro}>
                        Experience the timeless art of hand embroidery. From subtle elegance to bridal grandeur,
                        our Aari work defines perfection.
                    </p>
                </div>

                <div className={styles.grid}>
                    {aariHighlights.map((item) => (
                        <Link href="/services/aari-embroidery" key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image 
                                    src={item.image} 
                                    alt={item.title} 
                                    fill 
                                    className={styles.image} 
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            
                            <div className={styles.outerFrame}></div>
                            <div className={styles.innerFrame}></div>
                            <div className={styles.watermark}>{item.romanNum}</div>
                            
                            <div className={styles.content}>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.desc}>{item.desc}</p>
                                <span className={styles.exploreLink}>
                                    Explore Styles <span className={styles.arrow}>&rarr;</span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: "4rem" }}>
                    <Link href="/services/aari-embroidery" className={`btn ${styles.viewMoreBtn}`}>
                        View Aari Designs & Pricing
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default AariHighlights;
