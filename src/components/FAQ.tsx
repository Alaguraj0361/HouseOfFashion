"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./FAQ.module.css";

const faqData = [
    {
        question: "How long does it take to stitch a designer blouse or salwar suit?",
        answer: "For standard stitching, our turnaround time is 3 to 5 days. For bridal work and intricate Aari hand embroidery, we recommend booking at least 15 to 20 days in advance to ensure the highest quality craftsmanship."
    },
    {
        question: "Do you offer door step measurement services in Thoothukudi?",
        answer: "Yes! For wedding ensembles and bulk uniform bookings, we offer home measurement services within Thoothukudi city limits. Please contact us to schedule a date."
    },
    {
        question: "Can I bring my own fabric or do you supply it?",
        answer: "We specialize in custom stitching, so we recommend that you bring your own saree, blouse, or dress material. We do keep high-quality cotton linings, canvas stiffeners, designer laces, and beads in stock."
    },
    {
        question: "What are your starting charges for Aari & Maggam work blouses?",
        answer: "Aari embroidery pricing depends on the design complexity. Simple thread borders start from ₹1,500, while rich grand bridal designs containing heavy zardosi, beads, and stone work range between ₹5,000 to ₹15,000+."
    },
    {
        question: "Do you stitch uniforms for all local schools in Thoothukudi?",
        answer: "Yes, we stitch school and college uniforms for all educational institutions in Thoothukudi. We are well-acquainted with the specific uniform color schemes and dress patterns of local schools."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className="text-center" style={{ marginBottom: "3rem" }}>
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <div className="section-line"></div>
                </div>

                <div className={styles.contentWrapper}>
                    <div className={styles.faqList}>
                        {faqData.map((item, index) => (
                            <div
                                key={index}
                                className={`${styles.faqItem} ${activeIndex === index ? styles.active : ""}`}
                                onClick={() => toggleFAQ(index)}
                            >
                                <div className={styles.question}>
                                    <h3>{item.question}</h3>
                                    <span className={styles.icon}>{activeIndex === index ? "−" : "+"}</span>
                                </div>
                                <div
                                    className={styles.answer}
                                    style={{ maxHeight: activeIndex === index ? "200px" : "0" }}
                                >
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.imageWrapper}>
                        <Image
                            src="/images/aari-bridal-new.png"
                            alt="Ladies Custom Tailoring Studio in Thoothukudi FAQ"
                            fill
                            className={styles.image}
                            sizes="(max-width: 992px) 100vw, 40vw"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
