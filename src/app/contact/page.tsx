"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./contact.module.css";
import React, { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'Blouse Stitching',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Enquiry sent successfully! We will get back to you soon.");
        setFormData({ name: '', email: '', phone: '', service: 'Blouse Stitching', message: '' });
    };

    return (
        <>
            <Navbar />
            <main className={styles.contactContainer}>
                <section className={styles.infoSide}>
                    <h1>Get in Touch</h1>
                    <p style={{ marginBottom: '4rem', fontSize: '1.2rem', color: '#eee' }}>
                        Whether it&apos;s for your big day or a personalized style update, 
                        we are here to help you shine.
                    </p>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>📍</span>
                        <div className={styles.detailContent}>
                            <h3>Our Studio</h3>
                            <p>Plot No. 45, MG Road, Anna Nagar East,<br />Chennai - 600102</p>
                        </div>
                    </div>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>📞</span>
                        <div className={styles.detailContent}>
                            <h3>Call Us</h3>
                            <p>+91 98765 43210<br />Mon - Sat: 10:00 AM - 8:00 PM</p>
                        </div>
                    </div>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>✉️</span>
                        <div className={styles.detailContent}>
                            <h3>Email</h3>
                            <p>enquiry@houseoffashion.com<br />support@houseoffashion.com</p>
                        </div>
                    </div>
                </section>

                <section className={styles.formSide}>
                    <div className={styles.formWrapper}>
                        <h2>Send an Enquiry</h2>
                        <p>Fill out the form below and our designer will contact you within 24 hours.</p>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.inputGroup}>
                                <label htmlFor="name">Full Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    placeholder="Your Name" 
                                    required 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="phone">Phone Number</label>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    placeholder="+91 XXXXX XXXXX" 
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>

                            <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                <label htmlFor="email">Email Address</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    placeholder="yourname@gmail.com" 
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>

                            <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                <label htmlFor="service">Service Interested In</label>
                                <select 
                                    id="service" 
                                    value={formData.service}
                                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                                >
                                    <option>Bridal Aari Work</option>
                                    <option>Blouse Stitching</option>
                                    <option>Lehenga Customization</option>
                                    <option>Salwar / Chudidhar</option>
                                    <option>Uniform Service</option>
                                    <option>Other / Consultation</option>
                                </select>
                            </div>

                            <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                <label htmlFor="message">Your Message / Requirements</label>
                                <textarea 
                                    id="message" 
                                    className={styles.textarea} 
                                    placeholder="Tell us about your requirements..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary submitBtn">
                                Send Message &rarr;
                            </button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
