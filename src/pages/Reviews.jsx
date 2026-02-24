import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import PageHero from '../components/PageHero'
import './Reviews.css'

const reviews = [
    { name: 'Priya Sharma', rating: 5, date: 'January 2024', text: 'Best women\'s gym in Bhopal! The trainers are very knowledgeable and supportive. I lost 12 kg in 4 months. The steam room is an added bonus. Highly recommended to all ladies!', tag: 'Weight Loss' },
    { name: 'Anjali Verma', rating: 5, date: 'December 2023', text: 'Very professional and hygienic environment. The trainers understand women\'s body and give proper guidance. The locker facility is also very good. 5 stars easily!', tag: 'Overall' },
    { name: 'Neha Gupta', rating: 4, date: 'November 2023', text: 'I\'ve been a member for 3 years and the trainers are excellent. They push you in the right way and monitor your diet too. The gym is clean and well-maintained.', tag: 'Long-term Member' },
    { name: 'Sunita Yadav', rating: 5, date: 'October 2023', text: 'Amazing place for women to work out without any hesitation. The atmosphere is very positive and welcoming. Trainers are certified and very helpful. Love it!', tag: 'Atmosphere' },
    { name: 'Kavita Joshi', rating: 5, date: 'September 2023', text: 'Mad Fitness Hub changed my life! In 6 months I have become so much healthier and stronger. The personal trainer sessions are totally worth it. Thank you!', tag: 'Personal Training' },
    { name: 'Radha Mishra', rating: 4, date: 'August 2023', text: 'Good gym with all basic to advanced equipment. The steam room is very relaxing after a heavy workout. Staff is friendly and the trainer is very motivating.', tag: 'Facilities' },
    { name: 'Geeta Patel', rating: 5, date: 'July 2023', text: 'Excellent women gym in Arera Colony. Safe environment, experienced trainers, and great results. Transformed my body and confidence in just 3 months!', tag: 'Transformation' },
    { name: 'Meena Singh', rating: 5, date: 'June 2023', text: 'I was looking for a good gym for women and Mad Fitness Hub is the best choice. Very caring trainers, clean facilities, and great results. Highly recommend!', tag: 'Recommendation' },
    { name: 'Shreya Kumar', rating: 4, date: 'May 2023', text: 'Amazing gym with great equipments. The trainers are professional and guide well. Good ventilation and cleanliness. The steam room adds so much value!', tag: 'Equipment' },
]

function Stars({ rating }) {
    return (
        <div className="review-stars">
            {[...Array(5)].map((_, i) => (
                <span key={i} className={i < rating ? 'star star--filled' : 'star'}>★</span>
            ))}
        </div>
    )
}

export default function Reviews() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

    return (
        <div className="page reviews-page">
            <PageHero
                badge="Member Reviews"
                title={`Trusted by <span>181+ Happy Members</span>`}
                subtitle="Real stories from real women. See why Mad Fitness Hub is Bhopal's most loved women's gym."
            />

            {/* Rating Overview */}
            <section className="rating-overview" ref={ref}>
                <div className="container">
                    <div className="rating-overview__inner">
                        <motion.div
                            className="rating-overview__score"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="rating-big">
                                {inView && <CountUp start={0} end={4.2} duration={2} decimals={1} />}
                            </div>
                            <div className="rating-stars-big">★★★★☆</div>
                            <div className="rating-out-of">Out of 5.0</div>
                        </motion.div>

                        <div className="rating-bars">
                            {[
                                { stars: 5, percent: 62, count: 112 },
                                { stars: 4, percent: 25, count: 45 },
                                { stars: 3, percent: 8, count: 15 },
                                { stars: 2, percent: 3, count: 5 },
                                { stars: 1, percent: 2, count: 4 },
                            ].map(r => (
                                <div key={r.stars} className="rating-bar-row">
                                    <span className="rating-bar-label">{r.stars}★</span>
                                    <div className="rating-bar-track">
                                        <motion.div
                                            className="rating-bar-fill"
                                            initial={{ width: 0 }}
                                            animate={inView ? { width: `${r.percent}%` } : {}}
                                            transition={{ duration: 1, delay: 0.3 }}
                                        />
                                    </div>
                                    <span className="rating-bar-count">{r.count}</span>
                                </div>
                            ))}
                        </div>

                        <motion.div
                            className="rating-summary"
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="rating-summary__num">181+</div>
                            <div className="rating-summary__text">Verified Google Reviews</div>
                            <a
                                href="https://www.google.com/maps"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline btn-sm"
                                style={{ marginTop: '16px' }}
                            >
                                View on Google Maps
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Reviews Grid */}
            <section className="section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-badge">Member Testimonials</span>
                        <h2 className="section-title">What Our <span>Members Say</span></h2>
                    </motion.div>

                    <div className="reviews-masonry">
                        {reviews.map((r, i) => (
                            <motion.div
                                key={r.name}
                                className="review-card card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (i % 3) * 0.1 }}
                            >
                                <div className="review-card__top">
                                    <div className="review-avatar">{r.name.charAt(0)}</div>
                                    <div>
                                        <div className="review-name">{r.name}</div>
                                        <div className="review-date">{r.date}</div>
                                    </div>
                                    <span className="tag review-tag">{r.tag}</span>
                                </div>
                                <Stars rating={r.rating} />
                                <p className="review-text">"{r.text}"</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
