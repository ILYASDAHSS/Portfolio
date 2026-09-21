import { useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";

function Navbar({ language, toggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const labels = {
    en: {
      home: "Home",
      projects: "Projects",
      services: "Services",
      about: "About Me",
      contact: "Contact Me",
    },
    fr: {
      home: "Accueil",
      projects: "Projets",
      services: "Services",
      about: "À propos",
      contact: "Contactez-moi",
    },
  };

  return (
    <header>
      <h1 className="logo"> DAHSS ILYAS</h1>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
          >
            {labels[language].home}
          </Link>
        </li>

        <li>
          <Link
            to="projects"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
          >
            {labels[language].projects}
          </Link>
        </li>

        <li>
          <Link
            to="services"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
          >
            {labels[language].services}
          </Link>
        </li>

        <li>
          <Link
            to="about"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
          >
            {labels[language].about}
          </Link>
        </li>

        <a
          href="https://mail.google.com/mail/?view=cm&to=dahssilyas@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
          onClick={closeMenu}
        >
          {labels[language].contact}
        </a>

        <button className="lang-toggle" onClick={toggleLanguage} type="button">
          {language === "en" ? "FR" : "EN"}
        </button>
      </nav>

      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}

export default Navbar;
