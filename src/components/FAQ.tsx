"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./FAQ.module.css";

const faqData = [
    {
        question: "How long does it take to stitch a blouse or salwar suit?",
        answer: "For regular stitching, it takes 3-5 days. For bridal and heavy embroidery work, we recommend booking at least 15-20 days in advance to ensure perfection."
    },
    {
        question: "Do you provide fabric or should I bring my own?",
        answer: "We primarily focus on stitching, so we recommend you bring your own fabric. However, we do have a selection of lining materials and fancy laces available in-store."
    },
    {
        question: "Do you stitch school uniforms for all schools?",
        answer: "Yes, we stitch school uniforms for all local schools. We have specific measurements and patterns for different grades (LKG to 12th Std)."
    },
    {
        question: "Can I get my dress altered?",
        answer: "Yes, we provide alteration services for ladies' wear, including fitting adjustments, length reduction, and minor repairs."
    },
    {
        question: "What is the cost for Aari embroidery?",
        answer: "Aari work prices depend on the design complexity. Simple neck designs start from ₹1,500, while heavy bridal work can range from ₹5,000 to ₹15,000+."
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
                            src="/images/aari-bridal.png"
                            alt="Tailoring FAQ"
                            fill
                            className={styles.image}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
