import "./Navbar.css";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleClick = () => {
        setIsMenuOpen(prev => !prev);
    }

    return (
        <nav className="navbar">
            <div className="navbar__menu__button__container">
                <button className="navbar__menu__button" onClick={handleClick}>
                    <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
                </button>
            </div>

            <div className="navbar__logo__container">
                <h1 className="navbar__logo">Reflejo Astral</h1>
            </div>

            <div className={`navbar__links__container ${isMenuOpen ? "navbar__links__container__open" : ""}`}>
                <ul className="navbar__links">
                    <li><a href="#home" onClick={()=> setIsMenuOpen(false)} className="navbar__link">Inicio</a></li>
                    <li><a href="#tarot" onClick={()=> setIsMenuOpen(false)} className="navbar__link">El tarot</a></li>
                    <li><a href="#services" onClick={()=> setIsMenuOpen(false)} className="navbar__link">Servicios</a></li>
                    <li><a href="#vision" onClick={()=> setIsMenuOpen(false)} className="navbar__link">Nuestra Vision</a></li>
                    <li><a href="#dates" onClick={()=> setIsMenuOpen(false)} className="navbar__link">Fechas Clave</a></li>
                    <li><a href="#invocanos" onClick={()=> setIsMenuOpen(false)} className="navbar__link">Invocacion</a></li>
                </ul>
            </div>
        </nav>
    );
}
