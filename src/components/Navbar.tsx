"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    House of <span className={styles.goldText}>Fashion</span>
                </Link>

                {/* Desktop Nav */}
                <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
                    <ul className={styles.navList}>
                        <li className={styles.navItem}>
                            <Link href="/" className={styles.navLink} onClick={() => setIsOpen(false)}>Home</Link>
                        </li>
                        <li 
                            className={`${styles.navItem} ${styles.hasDropdown}`}
                            onMouseEnter={() => setServicesDropdownOpen(true)}
                            onMouseLeave={() => setServicesDropdownOpen(false)}
                        >
                            <div className={styles.navLinkWrapper}>
                                <Link 
                                    href="/services" 
                                    className={styles.navLink} 
                                    onClick={() => {
                                        setIsOpen(false);
                                        setServicesDropdownOpen(false);
                                    }}
                                >
                                    Services
                                </Link>
                                <button 
                                    className={`${styles.dropdownToggle} ${servicesDropdownOpen ? styles.rotated : ""}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setServicesDropdownOpen(!servicesDropdownOpen);
                                    }}
                                    aria-expanded={servicesDropdownOpen}
                                    aria-label="Toggle Services Submenu"
                                >
                                    <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={styles.arrowIcon}>
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                            </div>
                            <ul className={`${styles.dropdownMenu} ${servicesDropdownOpen ? styles.showDropdown : ""}`}>
                                <li>
                                    <Link href="/services/designer-blouses" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Designer Blouses
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/aari-embroidery" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Aari Embroidery
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/salwar-suits" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Salwar Suits
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/bridal-lehengas" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Bridal Lehengas
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/evening-gowns" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Evening Gowns
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/kids-traditional" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Kids Traditional
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/uniform-stitching" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Uniform Stitching
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/alterations-refitting" className={styles.dropdownLink} onClick={() => { setIsOpen(false); setServicesDropdownOpen(false); }}>
                                        Alterations & Refitting
                                    </Link>
                                </li>
                            </ul>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/gallery" className={styles.navLink} onClick={() => setIsOpen(false)}>Gallery</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/pricing" className={styles.navLink} onClick={() => setIsOpen(false)}>Stitching Rates</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/about" className={styles.navLink} onClick={() => setIsOpen(false)}>About Us</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
                        </li>
                    </ul>
                </nav>

                {/* Hamburger */}
                <button
                    className={`${styles.hamburger} ${isOpen ? styles.active : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
