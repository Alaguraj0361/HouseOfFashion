"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./AariGallery.module.css";

const categories = [
    {
        id: "bridal",
        name: "Bridal Heavy Maggam",
        desc: "Royal wedding ensembles featuring heavy gold thread (Zardosi), glass Kundans, real pearls, and intricate doli/elephant hand-needlework for the ultimate bridal look.",
        items: [
            { id: "b1", title: "Grand Wedding Zardosi Blouse", image: "/images/aari-bridal-heavy-1.png", desc: "Full back bridal canvas with micro-zardosi beads." },
            { id: "b2", title: "Royal Kundan Peacock Motif", image: "/images/aari-bridal-heavy-2.png", desc: "Heavy peacock motif embroidery with stone work." },
            { id: "b3", title: "Adda-Stitched Wedding Scene", image: "/images/aari-bridal-heavy-3.png", desc: "Traditional wedding motifs hand-sewn on pure silk." }
        ]
    },
    {
        id: "floral",
        name: "Floral & Kundan Work",
        desc: "Elegant floral creepers, leafy branch motifs, and mango patterns stitched using premium zardosi thread, kundan stones, and matching silk thread highlights.",
        items: [
            { id: "f1", title: "Classic Floral Maggam Blouse", image: "/images/aari-floral-kundan-1.png", desc: "All-over gold creepers on deep crimson fabric." },
            { id: "f2", title: "Kundan Mango Motif Border", image: "/images/aari-floral-kundan-2.png", desc: "Traditional mango patterns along the sleeve cuffs." },
            { id: "f3", title: "Multicolor Silk Thread Floral", image: "/images/aari-floral-kundan-3.png", desc: "Contrast thread work outlines with pearl drops." }
        ]
    },
    {
        id: "cutwork",
        name: "Cutwork & Sleeves",
        desc: "Exquisite lattice cutworks along neck borders and sleeves, using premium mesh overlays, cut beads, and 3D embossed flower textures.",
        items: [
            { id: "c1", title: "Lattice Cutwork Back Neck", image: "/images/aari-cutwork-1.png", desc: "Intricate net-like cuts filled with tiny beads." },
            { id: "c2", title: "3D Embossed Rose Sleeve", image: "/images/aari-cutwork-2.png", desc: "Raised thread petals on silk elbow sleeves." },
            { id: "c3", title: "Sheer Organza Border Detail", image: "/images/aari-cutwork-3.png", desc: "Embroidery motifs layered on sheer designer organza." }
        ]
    },
    {
        id: "minimal",
        name: "Minimalist & Silk Borders",
        desc: "Elegant and clean gold thread lines, single-line kundan piping, and minimalist bead rows. Perfect for simple silk sarees and festival wear.",
        items: [
            { id: "m1", title: "Sleek Zari Double Border", image: "/images/aari-minimal-1.png", desc: "Elegant gold thread border with micro-bead highlights." },
            { id: "m2", title: "Delicate Bead Line Piping", image: "/images/aari-minimal-2.png", desc: "Minimalist border lines along the sleeves and back." },
            { id: "m3", title: "Classic Buttia Placement Blouse", image: "/images/aari-minimal-3.png", desc: "Scattered kundan buttis across the back of the blouse." }
        ]
    }
];

const AariGallery = () => {
    const [activeTab, setActiveTab] = useState("bridal");

    const currentCategory = categories.find((cat) => cat.id === activeTab) || categories[0];

    return (
        <section className={styles.gallerySection}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h2 className="section-title">Aari & Maggam Design Gallery</h2>
                    <div className="section-line"></div>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        Filter through our extensive handcrafted collections by design category to find the perfect style for your special occasion.
                    </p>
                </div>

                {/* Tabs */}
                <div className={styles.tabContainer}>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`${styles.tabBtn} ${activeTab === cat.id ? styles.activeTab : ""}`}
                            onClick={() => setActiveTab(cat.id)}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Category Description */}
                <div className={styles.categoryInfo}>
                    <p>{currentCategory.desc}</p>
                </div>

                {/* Grid */}
                <div key={activeTab} className={`${styles.imageGrid} animate-fade-in`}>
                    {currentCategory.items.map((item) => (
                        <div key={item.id} className={styles.galleryCard}>
                            <div className={styles.imageWrapper}>
                                <Image 
                                    src={item.image} 
                                    alt={item.title} 
                                    fill 
                                    className={styles.galleryImage}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className={styles.overlay}>
                                    <span className={styles.categoryLabel}>{currentCategory.name}</span>
                                </div>
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDesc}>{item.desc}</p>
                                <Link href="/contact" className={styles.cardLink}>
                                    Book This Design &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AariGallery;
