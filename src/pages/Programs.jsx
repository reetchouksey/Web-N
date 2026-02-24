import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHero from '../components/PageHero'
import { FiClock, FiTarget, FiChevronDown, FiCheckCircle } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import './Programs.css'

const programs = [
    {
        id: 1,
        title: 'Weight Loss Program',
        badge: 'Most Popular',
        badgeColor: 'pink',
        duration: '8–12 Weeks',
        goal: 'Fat loss & Toning',
        icon: '🔥',
        desc: 'Our signature weight loss program combines cardio, strength training, and nutrition guidance to help you shed fat effectively and sustainably. Designed specifically for women by our expert trainers.',
        benefits: ['Tailored cardio & HIIT sessions', 'Nutrition plan included', 'Weekly body composition check', 'Personalized diet advice', 'Progress tracking app', 'Group motivation sessions'],
    },
    {
        id: 2,
        title: 'Strength Training',
        badge: 'Transform',
        badgeColor: 'purple',
        duration: '12 Weeks',
        goal: 'Build lean muscle',
        icon: '💪',
        desc: 'Build real strength and a toned physique with our women-focused strength training program. Learn proper form, progressive overload, and how to train effectively with weights.',
        benefits: ['Progressive weight training', 'Compound & isolation exercises', 'Postural correction', 'Core strength focus', '1-on-1 form coaching', 'Strength assessment'],
    },
    {
        id: 3,
        title: 'Personal Training',
        badge: 'Premium',
        badgeColor: 'purple',
        duration: 'Ongoing / Flexible',
        goal: 'Custom to your goals',
        icon: '🎯',
        desc: 'Get 100% dedicated attention from our certified trainers. Personal training sessions are fully customized to your body type, fitness level, goals, and schedule.',
        benefits: ['1:1 dedicated trainer sessions', 'Fully customized workout plan', 'Flexible scheduling', 'Ongoing progress reviews', 'Nutrition coaching', 'Fastest results guaranteed'],
    },
    {
        id: 4,
        title: 'Yoga & Flexibility',
        badge: 'Wellness',
        badgeColor: 'pink',
        duration: 'Ongoing',
        goal: 'Mobility & mental wellness',
        icon: '🧘‍♀️',
        desc: 'Balance your fitness routine with yoga and flexibility training. Improve posture, reduce stress, enhance mobility, and connect mind and body in a calming women-only setting.',
        benefits: ['All levels welcome', 'Stress relief & mindfulness', 'Improved flexibility', 'Better posture & balance', 'Breathing techniques', 'Relaxation practices'],
    },
    {
        id: 5,
        title: 'HIIT Workouts',
        badge: 'High Energy',
        badgeColor: 'pink',
        duration: '4–8 Weeks',
        goal: 'Burn fat fast',
        icon: '⚡',
        desc: 'High-Intensity Interval Training designed for maximum caloric burn in minimal time. These energetic group sessions are perfect for busy women who want big results fast.',
        benefits: ['30-45 minute sessions', 'Maximum calorie burn', 'Improved cardiovascular health', 'Energizing group atmosphere', 'No equipment needed', 'Modification for all levels'],
    },
    {
        id: 6,
        title: 'Body Transformation',
        badge: 'Complete',
        badgeColor: 'purple',
        duration: '16 Weeks',
        goal: 'Complete body overhaul',
        icon: '✨',
        desc: 'A comprehensive 16-week journey covering all aspects of fitness – workout, nutrition, lifestyle habits, and mindset – for a total body and life transformation.',
        benefits: ['Comprehensive lifestyle plan', 'Workout + nutrition combo', 'Mindset coaching', 'Before & after photos', 'Community support group', 'Lifetime progress tracking'],
    },
]

export default function Programs() {
    const [expanded, setExpanded] = useState(null)

    return (
        <div className="page programs-page">
            <PageHero
                badge="Training Programs"
                title={`Fitness Programs Designed <span>For Women</span>`}
                subtitle="Science-backed, results-driven programs led by expert trainers. Every woman, every goal – we've got you covered."
            />

            <section className="section">
                <div className="container">
                    <div className="programs-grid">
                        {programs.map((p, i) => (
                            <motion.div
                                key={p.id}
                                className="program-card card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <div className="program-card__header">
                                    <div className="program-emoji">{p.icon}</div>
                                    <span className={`program-badge program-badge--${p.badgeColor}`}>{p.badge}</span>
                                </div>
                                <h3 className="program-title">{p.title}</h3>
                                <div className="program-meta">
                                    <span><FiClock /> {p.duration}</span>
                                    <span><FiTarget /> {p.goal}</span>
                                </div>
                                <p className="program-desc">{p.desc}</p>

                                <button
                                    className="program-expand-btn"
                                    onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                                >
                                    <span>{expanded === p.id ? 'Hide Details' : 'View Benefits'}</span>
                                    <FiChevronDown className={expanded === p.id ? 'rotate' : ''} />
                                </button>

                                <AnimatePresence>
                                    {expanded === p.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="program-benefits"
                                        >
                                            <ul>
                                                {p.benefits.map(b => (
                                                    <li key={b}><FiCheckCircle className="benefit-check" /> {b}</li>
                                                ))}
                                            </ul>
                                            <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}>
                                                Inquire Now
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        style={{ textAlign: 'center', marginTop: '60px', padding: '40px', background: 'rgba(124,58,237,0.06)', borderRadius: '24px', border: '1px solid rgba(124,58,237,0.15)' }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '12px' }}>
                            Not Sure Which Program Is Right For You?
                        </h3>
                        <p style={{ color: 'var(--gray-400)', marginBottom: '24px' }}>Book a free consultation call with our expert trainers and get a personalized recommendation.</p>
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/contact" className="btn btn-primary btn-lg">Book Free Consultation</Link>
                            <a href="tel:08971769273" className="btn btn-outline btn-lg">Call Us Now</a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
