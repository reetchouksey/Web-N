import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import { FiAward, FiInstagram } from 'react-icons/fi'
import './Trainers.css'

const trainers = [
    {
        name: 'Priya Yadav',
        role: 'Head Trainer & Fitness Director',
        exp: '8+ Years',
        emoji: '👩‍💼',
        specializations: ['Weight Loss', 'Strength Training', 'HIIT', 'Nutrition Coaching'],
        certifications: ['ACE Certified Personal Trainer', 'Nutrition & Diet Planning', 'Women\'s Fitness Specialist'],
        bio: 'Priya leads the Mad Fitness Hub training team with 8+ years of expertise in women\'s fitness. Her personalized approach and deep knowledge of female physiology has helped hundreds of women achieve life-changing transformations.'
    },
    {
        name: 'Anita Sharma',
        role: 'Yoga & Wellness Coach',
        exp: '6+ Years',
        emoji: '🧘‍♀️',
        specializations: ['Hatha Yoga', 'Vinyasa Flow', 'Flexibility Training', 'Meditation'],
        certifications: ['RYT-200 Yoga Alliance', 'Mindfulness Practitioner', 'Prenatal Yoga Certified'],
        bio: 'Anita brings calm and balance to the hustle of fitness. Her yoga and wellness sessions are beloved by members for reducing stress, improving flexibility, and building mind-body connection.'
    },
    {
        name: 'Kavya Patel',
        role: 'Strength & Conditioning Trainer',
        exp: '5+ Years',
        emoji: '💪',
        specializations: ['Powerlifting', 'Body Composition', 'Functional Training', 'Sports Nutrition'],
        certifications: ['NSCA-CPT Certified', 'Sports Nutrition Diploma', 'TRX Certified Trainer'],
        bio: 'Kavya is passionate about breaking the myth that women shouldn\'t lift heavy. She guides members through safe, progressive strength programs that build confidence and real results.'
    },
    {
        name: 'Meera Singh',
        role: 'Cardio & Weight Loss Specialist',
        exp: '4+ Years',
        emoji: '🔥',
        specializations: ['HIIT Workouts', 'Cardio Training', 'Zumba', 'Fat Loss Programs'],
        certifications: ['ISSA Certified Trainer', 'Zumba Instructor License', 'First Aid & CPR Certified'],
        bio: 'Meera brings infectious energy to every session. Her HIIT and cardio programs are designed to maximize calorie burn while keeping workouts fun, motivating, and effective for all fitness levels.'
    },
]

export default function Trainers() {
    return (
        <div className="page trainers-page">
            <PageHero
                badge="Expert Trainers"
                title={`Meet Our <span>Knowledgeable Trainers</span>`}
                subtitle="Certified, passionate, and experienced fitness professionals dedicated to helping you reach your goals safely and effectively."
            />

            <section className="section">
                <div className="container">
                    <div className="trainers-grid">
                        {trainers.map((t, i) => (
                            <motion.div
                                key={t.name}
                                className="trainer-card card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="trainer-avatar">
                                    <span>{t.emoji}</span>
                                    <div className="trainer-exp-badge">{t.exp} Exp</div>
                                </div>

                                <h3 className="trainer-name">{t.name}</h3>
                                <p className="trainer-role">{t.role}</p>
                                <p className="trainer-bio">{t.bio}</p>

                                <div className="trainer-section-label"><FiAward /> Certifications</div>
                                <ul className="trainer-certs">
                                    {t.certifications.map(c => (
                                        <li key={c}>✓ {c}</li>
                                    ))}
                                </ul>

                                <div className="trainer-specializations">
                                    {t.specializations.map(s => (
                                        <span key={s} className="tag">{s}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="trainers-cta"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>Ready to Work With Our Expert Team?</h3>
                        <p>Book a free introductory session and meet your trainer today.</p>
                        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
                            <a href="/contact" className="btn btn-primary btn-lg">Book a Session</a>
                            <a href="tel:08971769273" className="btn btn-outline btn-lg">Call Us</a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
