
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Achievements", path: "/achievements" },
  { label: "Contact Us", path: "/contact" },
];

const practiceLinks = [
  { label: "Family Law", path: "/services/family-law" },
  {
    label: "Civil Litigation & Dispute Resolution",
    path: "/services/civil-litigation",
  },
  {
    label: "Corporate Law & Advisory",
    path: "/services/corporate-law",
  },
  {
    label: "Commercial Law & Contract Management",
    path: "/services/commercial-law",
  },
  {
    label: "Criminal Law & Defence",
    path: "/services/criminal-law",
  },
  {
    label: "Intellectual Property Rights",
    path: "/services/intellectual-property",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hol-footer">

      <div className="hol-footer-main">
        <div className="hol-footer-container">

          <div className="hol-footer-grid">

            {/* BRAND COLUMN */}

            <div className="hol-footer-brand">

              <Link to="/" className="hol-footer-logo">
                <img
                  src="/images/hari-om-legal-logo.png"
                  alt="Hari Om Legal"
                />
              </Link>

              <p className="hol-footer-description">
                A multi city law firm offering strategic legal
                advisory, litigation and dispute resolution
                across diverse practice areas.
              </p>

              <div className="hol-footer-social">

                <a
                  href="https://www.linkedin.com/company/hari-om-legal/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hol-social-icon"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/hariom_legal/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="hol-social-icon"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" />
                  </svg>
                </a>

              </div>
            </div>

            {/* QUICK LINKS */}

            <div className="hol-footer-column hol-footer-quick">

              <h3>Quick Links</h3>
              <span className="hol-footer-heading-line"></span>

              <ul>
                {quickLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>
                      <span className="hol-footer-chevron">›</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* PRACTICE AREAS */}

            <div className="hol-footer-column hol-footer-practices">

              <h3>Our Practices</h3>
              <span className="hol-footer-heading-line"></span>

              <ul>
                {practiceLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>
                      <span className="hol-footer-chevron">›</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>

            {/* CONTACT DETAILS */}

            <div className="hol-footer-column hol-footer-contact">

              <h3>Get In Touch</h3>
              <span className="hol-footer-heading-line"></span>

              <div className="hol-contact-item">

                <span className="hol-contact-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>

                <a href="tel:+918123838480">
                  +91 81238 38480
                </a>

              </div>

              <div className="hol-contact-item">

                <span className="hol-contact-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 7L2 7" />
                  </svg>
                </span>

                <a href="mailto:info@hariomlegal.in">
                  info@hariomlegal.in
                </a>

              </div>

              <div className="hol-footer-address">

                <span className="hol-contact-icon hol-location-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>

                <div>
                  <h4>Head Office | Bengaluru</h4>

                  <p>
                    No. 319/3, 5th Floor, 20th C Main Road,
                    80 Feet Road, Opp. Indoor Stadium,
                    Koramangala 8th Block,
                    Bengaluru 560 095
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* NEWSLETTER STRIP */}

          <div className="hol-footer-newsletter">

            <div className="hol-newsletter-info">

              <span className="hol-newsletter-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 7L2 7" />
                </svg>
              </span>

              <div>
                <h3>Stay Updated</h3>
                <p>
                  Stay connected with Hari Om Legal for firm
                  updates and important announcements.
                </p>
              </div>

            </div>

            <Link
              to="/contact"
              className="hol-newsletter-button"
            >
              Get In Touch
              <span>↗</span>
            </Link>

          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}

      <div className="hol-footer-bottom">

        <div className="hol-footer-container hol-footer-bottom-inner">

          <p>
            © {currentYear} Hari Om Legal. All Rights Reserved.
          </p>

          <div className="hol-footer-locations">
            <span>Bengaluru</span>
            <span>Pune</span>
            <span>Hyderabad</span>
            <span>Chennai</span>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
