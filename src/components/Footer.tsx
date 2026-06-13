import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.col}>
                    <h3 className={styles.logoText}>House of <span className={styles.gold}>Fashion</span></h3>
                    <p className={styles.desc}>
                        Thoothukudi's premier boutique for bespoke ladies tailoring. Celebrating classic elegance, premium fits, and custom bridal embroidery.
                        <br /><strong style={{ color: 'var(--primary-color)' }}>Exclusively for Ladies.</strong>
                    </p>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Explore</h4>
                    <ul className={styles.links}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/services">Services</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                        <li><Link href="/pricing">Stitching Rates</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Visit Our Boutique</h4>
                    <address className={styles.address}>
                        Plot No. 45, WGC Road,<br />
                        Opp. Cathedral Church,<br />
                        Thoothukudi, TN - 628002
                    </address>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Connect With Us</h4>
                    <p className={styles.contactInfo}>📞 +91 98765 43210</p>
                    <p className={styles.contactInfo}>✉️ info@houseoffashiontky.com</p>
                    <div className={styles.socials} style={{ marginTop: '1rem', display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--primary-color)' }}>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <p>&copy; {new Date().getFullYear()} House of Fashion Thoothukudi. All rights reserved.</p>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>Premium Ladies Tailoring & Aari Embroidery Studio</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
