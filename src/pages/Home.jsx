import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { FiPhone, FiStar, FiAward, FiUsers, FiHeart, FiZap, FiShield, FiCheckCircle, FiActivity, FiLock } from 'react-icons/fi'
import { FaWhatsapp, FaSteam, FaDumbbell, FaRunning, FaSpa } from 'react-icons/fa'
import './Home.css'

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } })
}

const stats = [
    { number: 11, suffix: '+', label: 'Years Experience', icon: <FiAward /> },
    { number: 181, suffix: '+', label: 'Happy Members', icon: <FiUsers /> },
    { number: 4.2, suffix: '⭐', label: 'Average Rating', icon: <FiStar />, decimals: 1 },
    { number: 500, suffix: '+', label: 'Lives Transformed', icon: <FiHeart /> },
]

const highlights = [
    { icon: <FaDumbbell />, title: 'Fully Equipped Gym', desc: 'State-of-the-art cardio machines, free weights, and strength equipment' },
    { icon: <FaSteam />, title: 'Steam Room', desc: 'Premium steam room to relax muscles and detoxify after intense workouts' },
    { icon: <FiLock />, title: 'Locker Facility', desc: 'Safe and secure lockers for your valuables and personal belongings' },
    { icon: <FiShield />, title: 'Women-Only Zone', desc: 'A safe, comfortable, and empowering environment exclusively for women' },
    { icon: <FiAward />, title: 'Expert Trainers', desc: "Certified trainers with specialized knowledge in women's fitness" },
    { icon: <FaSpa />, title: 'Diverse Programs', desc: 'Weight loss, strength, yoga, HIIT, and personalized fitness plans' },
]

const testimonials = [
    { name: 'Priya Sharma', text: 'Best gym in Bhopal for women! The trainers are so knowledgeable and supportive. Lost 12 kg in 4 months!', rating: 5 },
    { name: 'Anjali Verma', text: 'Very professional and hygienic gym. The steam room is amazing. Highly recommend to all women.', rating: 5 },
    { name: 'Neha Gupta', text: 'I\'ve been coming here for 3 years. The atmosphere is so welcoming. Experienced trainers!', rating: 4 },
]

export default function Home() {
    const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 })

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__bg">
                    <div className="hero__orb hero__orb--1" />
                    <div className="hero__orb hero__orb--2" />
                    <div className="hero__orb hero__orb--3" />
                    <div className="hero__grid" />
                </div>

                <div className="container hero__content">
                    <motion.div
                        className="hero__badge"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span>⭐ 4.2 Rated</span>
                        <span className="hero__badge-divider">|</span>
                        <span>11+ Years Trusted</span>
                        <span className="hero__badge-divider">|</span>
                        <span>Arera Colony, Bhopal</span>
                    </motion.div>

                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        Transform Your
                        <span className="hero__title--gradient"> Fitness Journey</span>
                        <br />at Mad Fitness Hub
                    </motion.h1>

                    <motion.p
                        className="hero__subtitle"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        Bhopal's most trusted women-focused fitness center. With expert trainers, premium equipment, and a safe empowering environment – your transformation begins here.
                    </motion.p>

                    <motion.div
                        className="hero__cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            <FiZap /> Join Now
                        </Link>
                        <Link to="/contact" className="btn btn-outline btn-lg">
                            Book Free Trial
                        </Link>
                        <a href="tel:08971769273" className="btn btn-pink btn-lg">
                            <FiPhone /> 08971769273
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero__features"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                    >
                        {['11+ Years Experience', '4.2⭐ Rating (181 Reviews)', 'Steam Room', 'Locker Facility', 'Expert Trainers', 'Women-Only Gym'].map(f => (
                            <span key={f} className="hero__feature-tag">
                                <FiCheckCircle className="hero__check" /> {f}
                            </span>
                        ))}
                    </motion.div>
                </div>

                <div className="hero__scroll-indicator">
                    <div className="hero__scroll-ball" />
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section" ref={statsRef}>
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                className="stat-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-number">
                                    {statsInView && (
                                        <CountUp
                                            start={0}
                                            end={stat.number}
                                            duration={2}
                                            decimals={stat.decimals || 0}
                                        />
                                    )}
                                    <span>{stat.suffix}</span>
                                </div>
                                <div className="stat-label">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="section highlights-section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <span className="section-badge">Why Choose Us</span>
                        <h2 className="section-title">Everything You Need<br />for <span>Your Best Fitness</span></h2>
                        <p className="section-subtitle">Premium facilities and expert guidance to help every woman achieve her fitness goals in a safe, supportive space.</p>
                    </motion.div>

                    <div className="highlights-grid">
                        {highlights.map((h, i) => (
                            <motion.div
                                key={h.title}
                                className="card highlight-card"
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={i * 0.1}
                            >
                                <div className="highlight-icon">{h.icon}</div>
                                <h3 className="highlight-title">{h.title}</h3>
                                <p className="highlight-desc">{h.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-banner">
                <div className="cta-banner__bg" />
                <div className="container cta-banner__content">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <h2 className="cta-banner__title">
                            Start Your Free Trial Today
                        </h2>
                        <p className="cta-banner__text">
                            Join Bhopal's most trusted women's gym. No commitment required – experience the Mad Fitness Hub difference for free!
                        </p>
                        <div className="cta-banner__actions">
                            <Link to="/contact" className="btn btn-primary btn-lg">Book Free Trial</Link>
                            <a
                                href="https://wa.me/918971769273?text=Hi!%20I%20want%20to%20book%20a%20free%20trial."
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-whatsapp btn-lg"
                            >
                                <FaWhatsapp /> WhatsApp Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Preview */}
            <section className="section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <span className="section-badge">What Members Say</span>
                        <h2 className="section-title">Loved by <span>Bhopal's Women</span></h2>
                        <p className="section-subtitle">181+ members trust us with their fitness journey. Here's what they say.</p>
                    </motion.div>

                    <div className="testimonials-preview-grid">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={t.name}
                                className="card testimonial-preview-card"
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={i * 0.1}
                            >
                                <div className="stars">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-name">— {t.name}</div>
                            </motion.div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <Link to="/reviews" className="btn btn-outline">View All Reviews →</Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
