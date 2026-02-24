import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import { FiPhone, FiMapPin, FiClock, FiMail, FiSend, FiCheckCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import './Contact.css'

const programs = ['Weight Loss Program', 'Strength Training', 'Personal Training', 'Yoga & Flexibility', 'HIIT Workouts', 'Body Transformation', 'General Membership']

export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', email: '', program: '', message: '', source: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        // In production, this would send to a backend/email service
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 5000)
        setForm({ name: '', phone: '', email: '', program: '', message: '', source: '' })
    }

    return (
        <div className="page contact-page">
            <PageHero
                badge="Get In Touch"
                title={`Join Mad Fitness Hub <span>Today</span>`}
                subtitle="Ready to start your transformation? Book a free trial, inquire about membership, or simply drop us a message. We'd love to hear from you!"
            />

            <section className="section">
                <div className="container contact-grid">
                    {/* Contact Info */}
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="contact-info__section">
                            <h2 className="contact-info__title">Let's Connect</h2>
                            <p className="contact-info__subtitle">Visit us, call us, or WhatsApp us. We're here to guide you every step of the way on your fitness journey.</p>
                        </div>

                        <div className="contact-cards">
                            <a href="tel:08971769273" className="contact-card">
                                <div className="contact-card__icon contact-card__icon--purple"><FiPhone /></div>
                                <div>
                                    <div className="contact-card__label">Call / WhatsApp</div>
                                    <div className="contact-card__value">08971769273</div>
                                </div>
                            </a>

                            <div className="contact-card">
                                <div className="contact-card__icon contact-card__icon--pink"><FiMapPin /></div>
                                <div>
                                    <div className="contact-card__label">Location</div>
                                    <div className="contact-card__value">Arera Colony, Bhopal</div>
                                    <div className="contact-card__sub">Madhya Pradesh, India</div>
                                </div>
                            </div>

                            <div className="contact-card">
                                <div className="contact-card__icon contact-card__icon--purple"><FiClock /></div>
                                <div>
                                    <div className="contact-card__label">Working Hours</div>
                                    <div className="contact-card__value">Mon–Sat: 6:00 AM – 11:00 PM</div>
                                    <div className="contact-card__sub">Sunday: 8:00 AM – 6:00 PM</div>
                                </div>
                            </div>

                            <a href="mailto:info@madfitnesshub.com" className="contact-card">
                                <div className="contact-card__icon contact-card__icon--pink"><FiMail /></div>
                                <div>
                                    <div className="contact-card__label">Email</div>
                                    <div className="contact-card__value">info@madfitnesshub.com</div>
                                </div>
                            </a>
                        </div>

                        <a
                            href="https://wa.me/918971769273?text=Hi%20Mad%20Fitness%20Hub!%20I%27m%20interested%20in%20joining%20your%20gym."
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-whatsapp"
                            style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                        >
                            <FaWhatsapp size={20} /> Chat with Us on WhatsApp
                        </a>

                        {/* Google Map Embed */}
                        <div className="map-embed">
                            <iframe
                                title="Mad Fitness Hub Location"
                                src="https://maps.google.com/maps?q=Arera+Colony+Bhopal&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="200"
                                style={{ border: 0, borderRadius: '12px', filter: 'invert(90%) hue-rotate(180deg)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>

                    {/* Inquiry Form */}
                    <motion.div
                        className="contact-form-wrapper card"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="form-title">Membership Inquiry Form</h3>
                        <p className="form-subtitle">Fill out the form and we'll get back to you within a few hours.</p>

                        {submitted ? (
                            <div className="form-success">
                                <FiCheckCircle className="form-success__icon" />
                                <h4>Thank You!</h4>
                                <p>Your inquiry has been received. We'll contact you within 24 hours. You can also WhatsApp us for faster response!</p>
                                <a
                                    href="https://wa.me/918971769273"
                                    className="btn btn-whatsapp"
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ marginTop: '16px' }}
                                >
                                    <FaWhatsapp /> WhatsApp Now
                                </a>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Your name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control"
                                            placeholder="Your phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="your@email.com"
                                        value={form.email}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Program Interested In</label>
                                    <select name="program" className="form-control" value={form.program} onChange={handleChange}>
                                        <option value="">Select a program...</option>
                                        {programs.map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">How did you hear about us?</label>
                                    <select name="source" className="form-control" value={form.source} onChange={handleChange}>
                                        <option value="">Select...</option>
                                        <option value="google">Google Search</option>
                                        <option value="google-maps">Google Maps</option>
                                        <option value="instagram">Instagram</option>
                                        <option value="facebook">Facebook</option>
                                        <option value="friend">Friend / Word of Mouth</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Message / Questions</label>
                                    <textarea
                                        name="message"
                                        className="form-control"
                                        rows="4"
                                        placeholder="Tell us your fitness goals, any questions..."
                                        value={form.message}
                                        onChange={handleChange}
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                                    <FiSend /> Submit Inquiry
                                </button>

                                <p className="form-note">🔒 Your information is safe with us. No spam, ever.</p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
