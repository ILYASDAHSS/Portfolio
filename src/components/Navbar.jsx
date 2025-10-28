import "./Navbar.css";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <header>
      <h1 className="logo">ILYAS</h1>

      <nav>
        <ul className="nav-links">
          <li>
            <Link to="home" smooth={true} duration={500} offset={-70}>
              Home
            </Link>
          </li>

          <li>
            <Link to="projects" smooth={true} duration={500} offset={-70}>
              Projects
            </Link>
          </li>

          <li>
            <Link to="services" smooth={true} duration={500} offset={-70}>
              Services
            </Link>
          </li>

          <li>
            <Link to="about" smooth={true} duration={500} offset={-70}>
              About Me
            </Link>
          </li>
        </ul>
      </nav>

      {/* Contact button */}
      <div>
        <a
          href="https://mail.google.com/mail/?view=cm&to=dahssilyas@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          Contact Me
        </a>
      </div>
    </header>
  );
}

export default Navbar;
