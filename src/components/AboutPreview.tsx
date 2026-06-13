import Link from "next/link";
import styles from "./AboutPreview.module.css";

const AboutPreview = () => {
    return (
        <section className={`section ${styles.aboutSection}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.imageContent}>
                    {/* Using a placeholder div designed with CSS to look like an image frame 
                since we want to focus on structure first */}
                    <div className={styles.imageFrame}>
                        <div className={styles.frameBorder}></div>
                    </div>
                </div>
                <div className={styles.textContent}>
                    <h4 className={styles.subHeading}>Our Story</h4>
                    <h2 className={styles.heading}>Legacy of Ladies Fashion</h2>
                    <div className={styles.line}></div>
                    <p className={styles.text}>
                        Welcome to House of Fashion, where we celebrate the elegance of womanhood through
                        exceptional tailoring. We strictly specialize in ladies' garments, understanding the
                        nuances of feminine cuts, drapes, and fits.
                    </p>
                    <p className={styles.text}>
                        Our team of expert designers and master tailors ensures that every blouse,
                        chudidhar, and gown is a masterpiece crafted exclusively for you.
                    </p>
                    <Link href="/about" className="btn btn-primary">Read More</Link>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
