"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./GalleryTabs.module.css";

const categories = ["All", "Blouses", "Chudidhars", "Gowns", "Lehengas", "Kurtis"];

const galleryData = [
    { id: 1, category: "Blouses", src: "/images/aari-bridal-new.png", title: "Bridal Maggam Blouse" },
    { id: 2, category: "Chudidhars", src: "/images/salwar-designer.png", title: "Designer Anarkali Suit" },
    { id: 3, category: "Gowns", src: "/images/gown-reception.png", title: "Reception Evening Gown" },
    { id: 4, category: "Blouses", src: "/images/blouse-designer.png", title: "Designer Back Neck Blouse" },
    { id: 5, category: "Chudidhars", src: "/images/chudi-1.png", title: "Elegant Salwar Kameez" },
    { id: 6, category: "Lehengas", src: "/images/lehenga-bridal.png", title: "Royal Wedding Lehenga" },
    { id: 7, category: "Kurtis", src: "/images/salwar-designer.png", title: "Casual Floral Kurti" },
    { id: 8, category: "Blouses", src: "/images/aari-bridal-new.png", title: "Intricate Aari Sleeve Work" },
    { id: 9, category: "Chudidhars", src: "/images/chudi-1.png", title: "Party Wear Chudidhar" },
    { id: 10, category: "Gowns", src: "/images/gown-reception.png", title: "Embellished Flare Gown" },
    { id: 11, category: "Blouses", src: "/images/blouse-designer.png", title: "Embroidered Silk Blouse" },
    { id: 12, category: "Lehengas", src: "/images/lehenga-bridal.png", title: "Reception Lehenga Set" },
];

interface GalleryTabsProps {
    limit?: number;
    showViewAll?: boolean;
}

const GalleryTabs = ({ limit, showViewAll = false }: GalleryTabsProps) => {
    const [activeTab, setActiveTab] = useState("All");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const filteredImages = activeTab === "All"
        ? galleryData
        : galleryData.filter(img => img.category === activeTab);

    const displayImages = limit ? filteredImages.slice(0, limit) : filteredImages;

    return (
        <div className={styles.galleryContainer}>
            <div className={styles.tabs}>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`${styles.tabBtn} ${activeTab === cat ? styles.active : ""}`}
                        onClick={() => setActiveTab(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {displayImages.map((item, index) => (
                    <div
                        key={`${item.id}-${index}`}
                        className={styles.card}
                        onClick={() => setSelectedImage(item.src)}
                    >
                        <div className={styles.imageWrapper}>
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className={styles.image}
                            />
                        </div>
                        <div className={styles.info}>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.category}>{item.category}</p>
                        </div>
                    </div>
                ))}
            </div>

            {showViewAll && (
                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <Link href="/gallery" className="btn btn-secondary">
                        View All {activeTab !== "All" ? activeTab : "Collections"} &rarr;
                    </Link>
                </div>
            )}

            {/* Lightbox Overlay */}
            {selectedImage && (
                <div
                    className={styles.lightboxOverlay}
                    onClick={() => setSelectedImage(null)}
                >
                    <div
                        className={styles.lightboxContent}
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
                    >
                        <button
                            className={styles.closeBtn}
                            onClick={() => setSelectedImage(null)}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        <img
                            src={selectedImage}
                            alt="Gallery Fullscreen"
                            className={styles.lightboxImage}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default GalleryTabs;
