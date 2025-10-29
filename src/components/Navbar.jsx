import { useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <h1 className="logo">ILYAS</h1>

      
      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
          >
            Home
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
            Projects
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
            Services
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
            About Me
          </Link>
        </li>

        <a
          href="https://mail.google.com/mail/?view=cm&to=dahssilyas@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
          onClick={closeMenu}
        >
          Contact Me
        </a>
      </nav>

      {/* Hamburger menu */}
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
