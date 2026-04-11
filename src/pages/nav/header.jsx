import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import './header.css';

function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 48px;
          background: rgba(2, 4, 8, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 20px;
        }

        .header-logo {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 800;
          background: linear-gradient(135deg, #6c63ff, #e040fb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-decoration: none;
          cursor: pointer;
          letter-spacing: -0.5px;
          flex-shrink: 0;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          padding: 0;
          list-style: none;
          flex: 1;
          justify-content: center;
        }

        .header-nav li {
          list-style: none;
        }

        .nav-link {
          display: inline-block;
          padding: 10px 20px;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          border-radius: 8px;
          transition: all 0.3s ease;
          border: 1px solid transparent;
          white-space: nowrap;
        }

        .nav-link:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(108, 99, 255, 0.3);
        }

        .nav-link.active {
          color: #fff;
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.2), rgba(224, 64, 251, 0.1));
          border-color: rgba(108, 99, 255, 0.4);
        }

        .header-cta {
          padding: 10px 24px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #e040fb);
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 0 20px rgba(108, 99, 255, 0.3);
          display: inline-block;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .header-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(108, 99, 255, 0.5);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 8px;
          flex-shrink: 0;
        }

        .hamburger span {
          width: 24px;
          height: 2px;
          background: linear-gradient(135deg, #6c63ff, #e040fb);
          border-radius: 2px;
          transition: all 0.3s ease;
          display: block;
        }

        .hamburger.active span:nth-child(1) {
          transform: rotate(45deg) translate(10px, 10px);
        }

        .hamburger.active span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
          transform: rotate(-45deg) translate(8px, -8px);
        }

        @media (max-width: 1024px) {
          .header {
            padding: 14px 24px;
          }

          .header-logo {
            font-size: 18px;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 12px 16px;
            flex-wrap: wrap;
          }

          .hamburger {
            display: flex;
          }

          .header-nav {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            background: rgba(2, 4, 8, 0.99);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            gap: 0;
            justify-content: flex-start;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
            padding: 0;
          }

          .header-nav.active {
            max-height: 400px;
            padding: 12px 0;
          }

          .header-nav li {
            width: 100%;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }

          .nav-link {
            display: block;
            padding: 14px 20px;
            border-radius: 0;
            border: none;
            font-size: 14px;
          }

          .nav-link:hover {
            background: rgba(108, 99, 255, 0.1);
          }

          .header-cta {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .header {
            padding: 10px 12px;
          }

          .header-logo {
            font-size: 16px;
          }

          .hamburger span {
            width: 20px;
          }

          .nav-link {
            font-size: 13px;
            padding: 12px 16px;
          }
        }
      `}</style>

      <Link to="/" className="header-logo">
        Portfolio
      </Link>

      <ul className={`header-nav ${isMenuOpen ? 'active' : ''}`}>
        <li>
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/education"
            className={`nav-link ${isActive('/education') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Education
          </Link>
        </li>
        <li>
          <Link
            to="/projects"
            className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </li>
      </ul>

      <Link to="/contact" className="header-cta">
        Let's Talk →
      </Link>

      <button
        className={`hamburger ${isMenuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}

export default Header;