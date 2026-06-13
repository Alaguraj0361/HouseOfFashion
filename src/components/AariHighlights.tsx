"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./AariHighlights.module.css";

const aariHighlights = [
    { id: 1, title: "Bridal Aari Work", image: "/images/aari-bridal.png", desc: "Intricate handwork for your special day." },
    { id: 2, title: "Simple Maggam", image: "/images/blouse-1.png", desc: "Elegant designs for festivals and parties." },
    { id: 3, title: "Heavy Zardosi", image: "/images/blouse-2.png", desc: "Royal look with heavy stone and thread work." },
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
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image src={item.image} alt={item.title} fill className={styles.image} />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.desc}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <Link href="/aari-embroidery" className="btn btn-primary">View Aari Designs & Pricing</Link>
                </div>
            </div>
        </section>
    );
};

export default AariHighlights;
