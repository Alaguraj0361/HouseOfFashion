"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./Prices.module.css";

// Data for Type 1: Top + Shawl + Pant (Salwar/Chudidhar Style)
const shawlSetData = [
    { id: 1, name: "Primary (1st - 5th)", price: "₹950", image: "/images/uniform-shawl-set.png", desc: "Cotton Top, Pant & Shawl Pattern" },
    { id: 2, name: "Middle (6th - 8th)", price: "₹1,150", image: "/images/uniform-shawl-set.png", desc: "Durable Poly-Cotton Set" },
    { id: 3, name: "High School (9th - 10th)", price: "₹1,350", image: "/images/uniform-shawl-set.png", desc: "Full Uniform Set with Dupatta" },
    { id: 4, name: "Higher Secondary (11th - 12th)", price: "₹1,650", image: "/images/uniform-shawl-set.png", desc: "Premium Fabric Set" },
];

// Data for Type 2: Top + Pant + Coat (Blazer Style)
const coatSetData = [
    { id: 5, name: "Primary (1st - 5th)", price: "₹1,500", image: "/images/uniform-coat-set.png", desc: "Shirt, Pant & Waistcoat" },
    { id: 6, name: "Middle (6th - 8th)", price: "₹1,800", image: "/images/uniform-coat-set.png", desc: "Shirt, Pant & Blazer" },
    { id: 7, name: "High School (9th - 10th)", price: "₹2,200", image: "/images/uniform-coat-set.png", desc: "Full Blazer Uniform Set" },
    { id: 8, name: "Higher Secondary (11th - 12th)", price: "₹2,600", image: "/images/uniform-coat-set.png", desc: "Premium Blazer Set" },
];

const Prices = () => {
    const [activeTab, setActiveTab] = useState("shawl"); // 'shawl' or 'coat'

    return (
        <section className={styles.container}>
            <h2 className={styles.sectionTitle}>School Uniform Packages</h2>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'shawl' ? styles.active : ''}`}
                    onClick={() => setActiveTab('shawl')}
                >
                    Salwar Set
                </button>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'coat' ? styles.active : ''}`}
                    onClick={() => setActiveTab('coat')}
                >
                    Coat Set
                </button>
            </div>

            {/* Content */}
            <div className={styles.grid}>
                {activeTab === 'shawl' ? (
                    shawlSetData.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image src={item.image} alt={item.name} fill className={styles.image} />
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.name}>{item.name}</h3>
                                <p className={styles.desc}>{item.desc}</p>
                                <p className={styles.price}>{item.price}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    coatSetData.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image src={item.image} alt={item.name} fill className={styles.image} />
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.name}>{item.name}</h3>
                                <p className={styles.desc}>{item.desc}</p>
                                <p className={styles.price}>{item.price}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Additional Info */}
            <div className={styles.note}>
                <p>* Prices may vary based on fabric choice and size measurements.</p>
                <p>* LKG - UKG Frocks also available separately.</p>
            </div>
        </section>
    );
};

export default Prices;
