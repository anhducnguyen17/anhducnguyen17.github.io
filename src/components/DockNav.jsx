import { FiHome, FiMail } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub, FaKaggle } from 'react-icons/fa'

function DockNav({ isHome = true }) {
    return (
        <nav className="dock-nav">
            <a href="/"
                className={`dock-nav__item${isHome ? ' dock-nav__item--active' : ''}`} title="Home" aria-current={isHome ? 'page' : undefined}>
                <FiHome />
            </a>
            <a
                href="https://linkedin.com/in/nguyen-anhduc17"
                target="_blank"
                rel="noopener noreferrer"
                className="dock-nav__item"
                title="LinkedIn"
            >
                <FaLinkedinIn />
            </a>
            <a
                href="https://github.com/AnhDuc174"
                target="_blank"
                rel="noopener noreferrer"
                className="dock-nav__item"
                title="GitHub"
            >
                <FaGithub />
            </a>
            <a
                href="https://www.kaggle.com/nganhduc2006"
                target="_blank"
                rel="noopener noreferrer"
                className="dock-nav__item"
                title="Kaggle"
            >
                <FaKaggle />
            </a>
            <a href="mailto:robertoducdz1704@gmail.com" className="dock-nav__item" title="Email">
                <FiMail />
            </a>
        </nav>
    )
}

export default DockNav
