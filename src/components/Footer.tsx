import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.col}>
                    <h3 className={styles.logoText}>House of <span className={styles.gold}>Fashion</span></h3>
                    <p className={styles.desc}>
                        Elevating your style with bespoke tailoring. Where tradition meets modern elegance.
                        <br /><strong>Exclusively for Ladies.</strong>
                    </p>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Explore</h4>
                    <ul className={styles.links}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/services">Services</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Visit Us</h4>
                    <address className={styles.address}>
                        123 Fashion Avenue,<br />
                        Design District,<br />
                        City, State 12345
                    </address>
                </div>

                <div className={styles.col}>
                    <h4 className={styles.heading}>Connect</h4>
                    <p className={styles.contactInfo}>+91 98765 43210</p>
                    <p className={styles.contactInfo}>info@houseoffashion.com</p>
                    <div className={styles.socials}>
                        {/* Social placeholders */}
                        <span>Instagram</span>
                        <span>Facebook</span>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container">
                    <p>&copy; 2024 House of Fashion. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
