import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header
      className="d-flex align-items-center text-light"
      style={{
        background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
      }}
    >
      <h3>My Portfolio</h3>

      <ul className="nav d-flex gap-3 ms-auto">
        {/* React Route */}
        <li>
          <Link to="/" className="text-light text-decoration-none">
            Home
          </Link>
        </li>

        {/* Section scrolling (same page) */}
        <li>
          <a href="#about" className="text-light">
            About
          </a>
        </li>

        <li>
          <a href="#contact" className="text-light">
            Contact
          </a>
        </li>

        {/* New Route */}
        <li>
          <Link to="/education" className="text-light text-decoration-none">
            Education
          </Link>
        </li>

        <li>
          <Link to="/projects" className="text-light text-decoration-none">
              Projects
          </Link>
        </li>
      </ul>
    </header>
  );
}

export default Header;