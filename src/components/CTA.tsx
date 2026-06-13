import Link from "next/link";
import styles from "./CTA.module.css";

const CTA = () => {
    return (
        <section className={styles.cta}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.title}>Ready to Transform Your Look?</h2>
                <p className={styles.text}>Book your appointment today for a consultation with our head designer.</p>
                <Link href="/contact" className="btn btn-primary">Book Now</Link>
            </div>
        </section>
    );
};

export default CTA;
