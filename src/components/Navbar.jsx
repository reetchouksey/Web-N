import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import './Navbar.css'

const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Facilities', path: '/facilities' },
    { label: 'Programs', path: '/programs' },
    { label: 'Trainers', path: '/trainers' },
    { label: 'Reviews', path: '/reviews' },
    { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => { setIsOpen(false) }, [location])

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
                <div className="container navbar__inner">
                    <Link to="/" className="navbar__logo">
                        <span className="logo-icon">💪</span>
                        <div className="logo-text">
                            <span className="logo-main">Mad Fitness</span>
                            <span className="logo-sub">Hub</span>
                        </div>
                    </Link>

                    <ul className="navbar__links">
                        {navLinks.map(link => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className={`navbar__link ${location.pathname === link.path ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="navbar__cta">
                        <a href="tel:08971769273" className="btn btn-outline btn-sm">
                            <FiPhone /> Call Now
                        </a>
                        <Link to="/contact" className="btn btn-primary btn-sm">
                            Join Now
                        </Link>
                    </div>

                    <button
                        className="navbar__hamburger"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                    >
                        <ul className="mobile-menu__links">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Link
                                        to={link.path}
                                        className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="mobile-menu__cta">
                            <a href="tel:08971769273" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                                <FiPhone /> 08971769273
                            </a>
                            <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                Join Now – Free Trial
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
