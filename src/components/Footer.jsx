import { Link } from 'react-router-dom'
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa'
import { FiPhone, FiMapPin, FiClock, FiMail } from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__glow" />
            <div className="container">
                <div className="footer__grid">
                    {/* Brand */}
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span>💪</span>
                            <div>
                                <div className="footer__logo-main">Mad Fitness Hub</div>
                                <div className="footer__logo-sub">Women's Fitness Center</div>
                            </div>
                        </div>
                        <p className="footer__desc">
                            Bhopal's most trusted women-focused gym with 11+ years of empowering women through fitness. Your transformation starts here.
                        </p>
                        <div className="footer__socials">
                            <a href="https://wa.me/918971769273" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
                            <a href="#" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
                            <a href="#" target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__col">
                        <h4 className="footer__heading">Quick Links</h4>
                        <ul className="footer__links">
                            {[['/', 'Home'], ['/about', 'About Us'], ['/facilities', 'Facilities'], ['/programs', 'Programs'], ['/trainers', 'Trainers'], ['/reviews', 'Reviews'], ['/contact', 'Contact']].map(([path, label]) => (
                                <li key={path}><Link to={path}>{label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div className="footer__col">
                        <h4 className="footer__heading">Programs</h4>
                        <ul className="footer__links">
                            {['Weight Loss Program', 'Strength Training', 'Personal Training', 'Yoga & Flexibility', 'HIIT Workouts', 'Body Transformation'].map(p => (
                                <li key={p}><Link to="/programs">{p}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer__col">
                        <h4 className="footer__heading">Contact Us</h4>
                        <ul className="footer__contact">
                            <li>
                                <FiMapPin className="footer__icon" />
                                <span>Arera Colony, Bhopal, Madhya Pradesh</span>
                            </li>
                            <li>
                                <FiPhone className="footer__icon" />
                                <a href="tel:08971769273">08971769273</a>
                            </li>
                            <li>
                                <FiMail className="footer__icon" />
                                <a href="mailto:info@madfitnesshub.com">info@madfitnesshub.com</a>
                            </li>
                            <li>
                                <FiClock className="footer__icon" />
                                <span>Mon–Sat: 6 AM – 11 PM<br />Sunday: 8 AM – 6 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="divider" style={{ margin: '40px 0 24px' }} />

                <div className="footer__bottom">
                    <p>© {new Date().getFullYear()} Mad Fitness Hub. All rights reserved. | Arera Colony, Bhopal</p>
                    <p>Made with ❤️ for Bhopal's women fitness community</p>
                </div>
            </div>
        </footer>
    )
}
