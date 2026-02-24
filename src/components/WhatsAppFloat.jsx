import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppFloat() {
    return (
        <a
            href="https://wa.me/918971769273?text=Hi%20Mad%20Fitness%20Hub!%20I%27m%20interested%20in%20joining%20your%20gym."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Chat on WhatsApp"
            title="Chat with us on WhatsApp"
        >
            <FaWhatsapp />
        </a>
    )
}
