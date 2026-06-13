"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const slides = [
    {
        image: "/images/hero-bg-new.png",
        title: "Refining Elegance, Stitch by Stitch",
        subtitle: "Exclusive Ladies Tailoring for Blouses, Chudidhars, and Designer Wear in Thoothukudi."
    },
    {
        image: "/images/salwar-designer.png",
        title: "Precision in Every Measure",
        subtitle: "Experience the perfect fit with our expert craftsmanship and attention to detail."
    },
    {
        image: "/images/gown-reception.png",
        title: "Contemporary Styles, Traditional Roots",
        subtitle: "From wedding ensembles to daily wear, we bring your fashion boutique dreams to life."
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className={styles.hero}>
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ""}`}
                >
                    <div className={styles.imageOverlay}></div>
                    <Image
                        src={slide.image}
                        alt="Hero Slide"
                        fill
                        className={styles.heroImage}
                        priority={index === 0}
                    />
                    <div className={`container ${styles.content} ${index === currentSlide ? styles.contentActive : ""}`}>
                        <h1 className={styles.title} dangerouslySetInnerHTML={{ __html: slide.title.replace("Elegance", "<span class='gold'>Elegance</span>") }}>
                        </h1>
                        <p className={styles.subtitle}>{slide.subtitle}</p>
                        <div className={styles.ctaGroup}>
                            <Link href="/contact" className="btn btn-primary">Book Appointment</Link>
                            <Link href="/services" className="btn btn-secondary" style={{ color: '#fff', borderColor: '#fff' }}>View Collections</Link>
                        </div>
                    </div>
                </div>
            ))}

            <div className={styles.indicators}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`${styles.dot} ${index === currentSlide ? styles.dotActive : ""}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;
