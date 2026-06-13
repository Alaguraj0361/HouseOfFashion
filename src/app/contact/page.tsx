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
        alert("Thank you! Your boutique enquiry has been sent successfully. Our chief designer will contact you within 24 hours.");
        setFormData({ name: '', email: '', phone: '', service: 'Blouse Stitching', message: '' });
    };

    return (
        <>
            <Navbar />
            <main className={`${styles.contactContainer} animate-fade-in`}>
                <section className={styles.infoSide}>
                    <h1>Get in Touch</h1>
                    <p style={{ marginBottom: '4rem', fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: '1.8' }}>
                        Ready to design your perfect outfit? Reach out to our design studio on WGC Road, Thoothukudi, or send us an enquiry online. We will help you shine on your special day.
                    </p>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>📍</span>
                        <div className={styles.detailContent}>
                            <h3>Our Boutique Studio</h3>
                            <p>Plot No. 45, WGC Road,<br />Opp. Cathedral Church,<br />Thoothukudi - 628002</p>
                        </div>
                    </div>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>📞</span>
                        <div className={styles.detailContent}>
                            <h3>Call/WhatsApp</h3>
                            <p>+91 98765 43210<br />+91 98765 43211<br />Mon - Sat: 10:00 AM - 8:00 PM</p>
                        </div>
                    </div>

                    <div className={styles.contactDetail}>
                        <span className={styles.icon}>✉️</span>
                        <div className={styles.detailContent}>
                            <h3>Email Us</h3>
                            <p>enquiry@houseoffashiontky.com<br />support@houseoffashiontky.com</p>
                        </div>
                    </div>
                </section>

                <section className={styles.formSide}>
                    <div className={styles.formWrapper}>
                        <h2>Send an Enquiry</h2>
                        <p>Fill out the form below and our designer will get back to you with measurements & pricing details.</p>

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
                                    <option>Western Gowns & Maxis</option>
                                    <option>Kids Wear & Frocks</option>
                                    <option>School/College Uniforms</option>
                                    <option>Other / Consultation</option>
                                </select>
                            </div>

                            <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                <label htmlFor="message">Your Message / Specific Requirements</label>
                                <textarea 
                                    id="message" 
                                    className={styles.textarea} 
                                    placeholder="Briefly describe your dress stitching requirements (e.g. puff sleeves, canvas lining, neck embroidery pattern)..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                ></textarea>
                            </div>

                            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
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
