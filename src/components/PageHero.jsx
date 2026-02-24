import { motion } from 'framer-motion'
import { FiAward, FiHeart, FiUsers, FiTarget, FiCheckCircle } from 'react-icons/fi'
import './PageHero.css'

export default function PageHero({ badge, title, subtitle }) {
    return (
        <section className="page-hero">
            <div className="page-hero__bg">
                <div className="page-hero__orb page-hero__orb--1" />
                <div className="page-hero__orb page-hero__orb--2" />
            </div>
            <div className="container page-hero__content">
                {badge && (
                    <motion.span
                        className="section-badge"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {badge}
                    </motion.span>
                )}
                <motion.h1
                    className="page-hero__title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    dangerouslySetInnerHTML={{ __html: title }}
                />
                {subtitle && (
                    <motion.p
                        className="page-hero__subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    )
}
