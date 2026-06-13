"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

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
                        <li className={styles.navItem}>
                            <Link href="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>Services</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/gallery" className={styles.navLink} onClick={() => setIsOpen(false)}>Gallery</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/pricing" className={styles.navLink} onClick={() => setIsOpen(false)}>Kids Uniforms</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/aari-embroidery" className={styles.navLink} onClick={() => setIsOpen(false)}>Aari Work</Link>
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
