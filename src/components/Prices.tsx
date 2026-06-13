"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./Prices.module.css";

// Blouses & Embroidery
const blousePrices = [
    { id: 1, name: "Simple Blouse (No Lining)", price: "₹350", image: "/images/blouse-designer.png", desc: "Perfect for daily wear and simple cotton sarees." },
    { id: 2, name: "Lined Blouse", price: "₹550", image: "/images/blouse-designer.png", desc: "Comfortable inner cotton lining with perfect finish." },
    { id: 3, name: "Designer Pattern Blouse", price: "₹800", image: "/images/blouse-designer.png", desc: "Trendy neck cuts, piping, and creative sleeves." },
    { id: 4, name: "Bridal Aari Work Blouse", price: "₹2,500 - ₹12,000+", image: "/images/aari-bridal-new.png", desc: "Intricate hand embroidery customized to your bridal theme." },
];

// Salwars & Kurtis
const salwarPrices = [
    { id: 5, name: "Simple Salwar Suit", price: "₹700", image: "/images/salwar-designer.png", desc: "Standard kameez and pant with premium cotton lining." },
    { id: 6, name: "Designer Patiala Set", price: "₹950", image: "/images/salwar-designer.png", desc: "Traditional pleated Patiala pants with matching kameez." },
    { id: 7, name: "Palazzo & Kurti Set", price: "₹1,000", image: "/images/salwar-designer.png", desc: "Modern flared palazzo trousers with designer top." },
    { id: 8, name: "Premium Anarkali Suit", price: "₹1,400", image: "/images/chudi-1.png", desc: "Flowing floor-length flare suit with custom details." },
];

// Lehengas & Gowns
const lehengaPrices = [
    { id: 9, name: "Kids Custom Lehenga", price: "₹1,500+", image: "/images/kids-wear-new.png", desc: "Traditional ghagra choli tailored for girls." },
    { id: 10, name: "Designer Evening Gown", price: "₹3,500+", image: "/images/gown-reception.png", desc: "Indo-Western styling, net overlays, and custom drapes." },
    { id: 11, name: "Reception Lehenga Set", price: "₹4,500+", image: "/images/lehenga-bridal.png", desc: "Double border work, heavy lining, and dupatta finishing." },
    { id: 12, name: "Grand Bridal Lehenga", price: "₹8,000 - ₹20,000+", image: "/images/lehenga-bridal.png", desc: "Full volume circular lehenga with canvas/can-can support." },
];

// Kids Wear & Uniforms
const uniformPrices = [
    { id: 13, name: "Kids Designer Frock", price: "₹700+", image: "/images/kids-gown.png", desc: "Layered tulle or cotton frocks for birthdays." },
    { id: 14, name: "Kids Traditional Pattu Pavadai", price: "₹900", image: "/images/kids-wear-new.png", desc: "Traditional South Indian silk skirt and top." },
    { id: 15, name: "School Uniform Salwar Set", price: "₹950", image: "/images/uniform-shawl-set.png", desc: "Cotton top, pant, and uniform shawl set." },
    { id: 16, name: "School Blazer & Coat Set", price: "₹1,650", image: "/images/uniform-coat-set.png", desc: "Uniform blazer/coat stitching with precise fit." },
];

const Prices = () => {
    const [activeTab, setActiveTab] = useState("blouses"); // blouses, salwars, lehengas, uniforms

    const getActiveData = () => {
        switch (activeTab) {
            case "blouses": return blousePrices;
            case "salwars": return salwarPrices;
            case "lehengas": return lehengaPrices;
            case "uniforms": return uniformPrices;
            default: return blousePrices;
        }
    };

    return (
        <section className={styles.container}>
            <h2 className={styles.sectionTitle}>Bespoke Stitching Rate Card</h2>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'blouses' ? styles.active : ''}`}
                    onClick={() => setActiveTab('blouses')}
                >
                    Blouses & Aari
                </button>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'salwars' ? styles.active : ''}`}
                    onClick={() => setActiveTab('salwars')}
                >
                    Salwars & Kurtis
                </button>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'lehengas' ? styles.active : ''}`}
                    onClick={() => setActiveTab('lehengas')}
                >
                    Lehengas & Gowns
                </button>
                <button
                    className={`${styles.tabBtn} ${activeTab === 'uniforms' ? styles.active : ''}`}
                    onClick={() => setActiveTab('uniforms')}
                >
                    Kids & Uniforms
                </button>
            </div>

            {/* Content */}
            <div className={styles.grid}>
                {getActiveData().map((item) => (
                    <div key={item.id} className={`${styles.card} glass-card`}>
                        <div className={styles.imageWrapper}>
                            <Image 
                                src={item.image} 
                                alt={item.name} 
                                fill 
                                className={styles.image} 
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            />
                        </div>
                        <div className={styles.info}>
                            <h3 className={styles.name}>{item.name}</h3>
                            <p className={styles.desc}>{item.desc}</p>
                            <p className={styles.price}>{item.price}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Additional Info */}
            <div className={styles.note}>
                <p>* Prices represent stitching charges only and exclude fabric costs (except lining/laces if requested).</p>
                <p>* Urgent 24-hour stitching service is available for select designs with a nominal express fee.</p>
                <p>* Customized group bookings or bulk school uniform orders qualify for special discounts.</p>
            </div>
        </section>
    );
};

export default Prices;
