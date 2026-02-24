import { motion } from 'framer-motion'
import { FiCheckCircle, FiHeart, FiAward, FiUsers, FiTarget } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'
import './About.css'

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const values = [
    { icon: <FiHeart />, title: 'Women-First', desc: 'Every decision we make puts our women members first – their comfort, safety, and progress.' },
    { icon: <FiAward />, title: 'Excellence', desc: 'We hold ourselves to the highest standards in training, equipment, and service.' },
    { icon: <FiUsers />, title: 'Community', desc: 'We foster a sisterhood where every woman uplifts and supports each other.' },
    { icon: <FiTarget />, title: 'Results-Driven', desc: 'We focus on real, measurable transformations with science-backed fitness programs.' },
]

const milestones = [
    { year: '2014', title: 'Founded', desc: 'Mad Fitness Hub opened its doors in Arera Colony, Bhopal with a vision to empower women.' },
    { year: '2016', title: 'Expansion', desc: 'Added state-of-the-art equipment and steam room facilities to enhance member experience.' },
    { year: '2019', title: '200+ Members', desc: 'Crossed the milestone of 200 active members, becoming Bhopal\'s trusted women\'s gym.' },
    { year: '2024', title: '4.2★ Rating', desc: 'Achieved a 4.2-star rating from 181+ reviews, cementing our reputation for excellence.' },
]

export default function About() {
    return (
        <div className="page about-page">
            <PageHero
                badge="Our Story"
                title={`Empowering Women Through <span>Fitness Since 2014</span>`}
                subtitle="11 years of transforming lives, building confidence, and creating a community where every woman thrives."
            />

            {/* Mission Section */}
            <section className="section">
                <div className="container about-mission">
                    <motion.div
                        className="about-mission__text"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <span className="section-badge">Our Mission</span>
                        <h2 className="section-title" style={{ textAlign: 'left' }}>
                            Creating a Space Where <span>Every Woman Belongs</span>
                        </h2>
                        <p style={{ color: 'var(--gray-300)', lineHeight: 1.8, marginBottom: '20px', fontSize: '1.05rem' }}>
                            Mad Fitness Hub was born from a simple belief: every woman deserves access to a safe, professional, and empowering fitness environment. In a world where gym culture can sometimes feel intimidating, we created a sanctuary where women of all ages, fitness levels, and backgrounds can pursue their health goals with confidence.
                        </p>
                        <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, marginBottom: '32px' }}>
                            Located in the heart of Arera Colony, Bhopal, we have spent 11 years refining our approach to women's fitness – combining expert training, premium facilities, and a supportive community that celebrates every milestone, big or small.
                        </p>
                        <ul className="about-mission__list">
                            {['Women-only fitness environment', 'Expert certified trainers', 'Personalized fitness programs', 'Safe & hygienic facilities', 'Supportive member community', 'Flexible timing options'].map(item => (
                                <li key={item}>
                                    <FiCheckCircle className="about-check" /> {item}
                                </li>
                            ))}
                        </ul>
                        <div style={{ marginTop: '32px' }}>
                            <Link to="/contact" className="btn btn-primary btn-lg">Join Our Community</Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-mission__visual"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="about-stats-visual">
                            {[
                                { n: '11+', l: 'Years Experience' },
                                { n: '181+', l: 'Google Reviews' },
                                { n: '4.2⭐', l: 'Star Rating' },
                                { n: '500+', l: 'Women Empowered' },
                            ].map(s => (
                                <div key={s.l} className="about-stat-box">
                                    <div className="about-stat-num">{s.n}</div>
                                    <div className="about-stat-lbl">{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values */}
            <section className="section" style={{ background: 'rgba(124,58,237,0.04)', borderTop: '1px solid rgba(124,58,237,0.1)', borderBottom: '1px solid rgba(124,58,237,0.1)' }}>
                <div className="container">
                    <motion.div className="section-header" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <span className="section-badge">What We Stand For</span>
                        <h2 className="section-title">Our <span>Core Values</span></h2>
                    </motion.div>
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <motion.div
                                key={v.title}
                                className="card value-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="value-icon">{v.icon}</div>
                                <h3 className="value-title">{v.title}</h3>
                                <p className="value-desc">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section">
                <div className="container">
                    <motion.div className="section-header" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <span className="section-badge">Our Journey</span>
                        <h2 className="section-title">A Decade of <span>Excellence</span></h2>
                    </motion.div>
                    <div className="timeline">
                        {milestones.map((m, i) => (
                            <motion.div
                                key={m.year}
                                className="timeline-item"
                                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                            >
                                <div className="timeline-year">{m.year}</div>
                                <div className="timeline-content card">
                                    <h3>{m.title}</h3>
                                    <p>{m.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
