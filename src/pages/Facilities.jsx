import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import { FaDumbbell, FaSteam, FaSpa } from 'react-icons/fa'
import { FiWifi, FiDroplet, FiShield, FiSun, FiActivity, FiClock, FiLock, FiPackage } from 'react-icons/fi'
import './Facilities.css'

const facilities = [
    {
        icon: <FaDumbbell />,
        title: 'Cardio & Strength Zone',
        desc: 'A full range of premium cardio equipment including treadmills, ellipticals, cycles, and cross-trainers. Complete with free weights, barbells, dumbbells, and resistance machines.',
        features: ['20+ Cardio Machines', 'Free Weight Section', 'Resistance Machines', 'Cable Systems'],
        color: 'purple'
    },
    {
        icon: <FaSteam />,
        title: 'Steam Room',
        desc: 'Unwind and recover in our premium steam room. Perfect for post-workout muscle relaxation, skin detox, and overall wellness. Exclusively for members.',
        features: ['Hygienic Environment', 'Temperature Controlled', 'Post-Workout Recovery', 'Relaxation & Detox'],
        color: 'pink'
    },
    {
        icon: <FiLock />,
        title: 'Locker Facility',
        desc: 'Safe and secure locker storage for all your belongings during your workout. Modern locks and ample space to keep you worry-free while you train.',
        features: ['Individual Lockers', 'Secure Locking System', 'Spacious Storage', 'Available Daily'],
        color: 'purple'
    },
    {
        icon: <FiDroplet />,
        title: 'Clean Restrooms',
        desc: 'Well-maintained, hygienic changing rooms and restrooms with all necessary amenities for a comfortable pre and post-workout experience.',
        features: ['Hygienic Maintenance', 'Changing Rooms', 'Hot Water Available', 'Daily Cleaning'],
        color: 'pink'
    },
    {
        icon: <FaSpa />,
        title: 'Functional Training Area',
        desc: 'Open floor space for stretching, yoga, HIIT workouts, bodyweight exercises, and group fitness activities. Equipped with mats and functional tools.',
        features: ['Open Training Space', 'Yoga Mats', 'Resistance Bands', 'Functional Equipment'],
        color: 'purple'
    },
    {
        icon: <FiActivity />,
        title: 'Fitness Assessment',
        desc: 'Regular body composition analysis and fitness assessments to track your progress and optimize your fitness plan for maximum results.',
        features: ['BMI Assessment', 'Body Composition', 'Progress Tracking', 'Monthly Check-ins'],
        color: 'pink'
    },
]

const amenities = [
    { icon: <FiShield />, label: 'Women-Only' },
    { icon: <FiWifi />, label: 'Free Wi-Fi' },
    { icon: <FiSun />, label: 'Air Conditioned' },
    { icon: <FiClock />, label: 'Open Till 11 PM' },
    { icon: <FiDroplet />, label: 'Water Station' },
    { icon: <FiLock />, label: 'Secure Lockers' },
]

export default function Facilities() {
    return (
        <div className="page facilities-page">
            <PageHero
                badge="Premium Facilities"
                title={`Everything You Need for Your <span>Best Workout</span>`}
                subtitle="State-of-the-art equipment and premium amenities designed exclusively for women's fitness and wellness."
            />

            {/* Facilities Grid */}
            <section className="section">
                <div className="container">
                    <div className="facilities-grid">
                        {facilities.map((f, i) => (
                            <motion.div
                                key={f.title}
                                className={`facility-card card facility-card--${f.color}`}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={`facility-icon facility-icon--${f.color}`}>{f.icon}</div>
                                <h3 className="facility-title">{f.title}</h3>
                                <p className="facility-desc">{f.desc}</p>
                                <ul className="facility-features">
                                    {f.features.map(feat => (
                                        <li key={feat}><span className="facility-dot" />  {feat}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Amenities Bar */}
            <section className="amenities-bar">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-badge">Quick Overview</span>
                        <h2 className="section-title">All <span>Amenities Included</span></h2>
                    </motion.div>
                    <div className="amenities-list">
                        {amenities.map((a, i) => (
                            <motion.div
                                key={a.label}
                                className="amenity-item"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <div className="amenity-icon">{a.icon}</div>
                                <span>{a.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
