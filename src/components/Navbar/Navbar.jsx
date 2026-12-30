
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import { FaInstagram } from "react-icons/fa";

const practices = [
  {
    number: "01",
    title: "Family Law",
    description:
      "Matrimonial matters, custody, maintenance and family disputes.",
    path: "/services/family-law",
  },
  {
    number: "02",
    title: "Civil Litigation & Dispute Resolution",
    description:
      "Property disputes, civil suits, injunctions and mediation.",
    path: "/services/civil-litigation",
  },
  {
    number: "03",
    title: "Corporate Law & Advisory",
    description:
      "Business formation, governance, compliance and legal advisory.",
    path: "/services/corporate-law",
  },
  {
    number: "04",
    title: "Commercial Law & Contract Management",
    description:
      "Commercial agreements, contracts, negotiations and settlements.",
    path: "/services/commercial-law",
  },
  {
    number: "05",
    title: "Criminal Law & Defence",
    description:
      "Criminal defence, bail matters, complaints and appeals.",
    path: "/services/criminal-law",
  },
  {
    number: "06",
    title: "Intellectual Property Rights",
    description:
      "Trademarks, copyrights, patents and brand protection.",
    path: "/services/property-law",
  },
];

const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Achievements", path: "/achievements" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const isPracticeActive = location.pathname.startsWith("/services");

  const closeMenus = () => {
    setMenuOpen(false);
    setPracticeOpen(false);
  };

  const togglePractice = () => {
    setPracticeOpen((prev) => !prev);
  };

  return (
    <header className="hol-header">
      <div className="hol-topbar">
        <div className="hol-container hol-topbar-inner">
          <div className="hol-topbar-left">
            <a href="tel:+918123838480">
              <span className="hol-top-icon">☎</span>
              +91 81238 38480
            </a>

            <a href="mailto:info@hariomlegal.in">
              <span className="hol-top-icon">✉</span>
              info@hariomlegal.in
            </a>
          </div>

          <div className="hol-topbar-right">
            <span className="hol-office-text">
              Bengaluru | Pune | Hyderabad | Chennai
            </span>

            <div className="hol-social-links">
              <a
                href="https://www.linkedin.com/company/hari-om-legal/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>

              <a
                href="https://www.instagram.com/hariom_legal/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav className="hol-navbar">
        <div className="hol-container hol-navbar-inner">
          <Link to="/" className="hol-brand" onClick={closeMenus}>
            <img
              src="/images/hari-om-legal-logo.png"
              alt="Hari Om Legal"
            />
          </Link>

          <div
            id="hol-navigation"
            className={`hol-navigation ${menuOpen ? "is-open" : ""}`}
          >
            {navigation.slice(0, 2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenus}
                className={`hol-nav-link ${
                  location.pathname === item.path ? "is-active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div
              className={`hol-practice ${
                practiceOpen ? "is-expanded" : ""
              }`}
            >
              <div className="hol-practice-trigger">
                <button
                  type="button"
                  className={`hol-practice-button ${
                    isPracticeActive ? "is-active" : ""
                  }`}
                  onClick={togglePractice}
                  aria-expanded={practiceOpen}
                  aria-haspopup="true"
                >
                  Our Practices

                  <span className="hol-practice-arrow">
                    <span />
                  </span>
                </button>
              </div>

              <div className="hol-mega-menu">
                <div className="hol-mega-content">
                  <div className="hol-mega-intro">
                    <span className="hol-eyebrow">
                      OUR LEGAL EXPERTISE
                    </span>

                    <h3>
                      Comprehensive Legal
                      <span> Solutions</span>
                    </h3>

                    <p>
                      Strategic legal guidance and professional
                      representation across diverse practice areas.
                    </p>

                    <Link
                      to="/our-practices"
                      className="hol-mega-view-all"
                      onClick={closeMenus}
                    >
                      Explore All Services <span>↗</span>
                    </Link>
                  </div>

                  <div className="hol-mega-grid">
                    {practices.map((practice) => (
                      <Link
                        key={practice.number}
                        to={practice.path}
                        className={`hol-mega-item ${
                          location.pathname === practice.path
                            ? "is-active"
                            : ""
                        }`}
                        onClick={closeMenus}
                      >
                        <span className="hol-mega-number">
                          {practice.number}
                        </span>

                        <div className="hol-mega-item-content">
                          <h4>{practice.title}</h4>
                          <p>{practice.description}</p>
                        </div>

                        <span className="hol-mega-item-arrow">↗</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="hol-mega-footer">
                  <span>
                    Professional. Strategic. Client Focused.
                  </span>

                  <Link to="/contact" onClick={closeMenus}>
                    Discuss Your Legal Requirements <span>↗</span>
                  </Link>
                </div>
              </div>
            </div>

            {navigation.slice(2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenus}
                className={`hol-nav-link ${
                  location.pathname === item.path ? "is-active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/book-consultation"
              className="hol-mobile-consult"
              onClick={closeMenus}
            >
              Book a Consultation <span>↗</span>
            </Link>
          </div>

          <Link to="/book-consultation" className="hol-consult-button">
            <span>Book a Consultation</span>
            <span className="hol-button-arrow">↗</span>
          </Link>

          <button
            type="button"
            className={`hol-menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setPracticeOpen(false);
            }}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="hol-navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
