
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Scale,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import logo from "../../assets/footer/logo.png";
import certificate from "../../assets/Certificate.pdf";
import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Our Offices", href: "/offices" },
  { label: "Contact Us", href: "/contact" },
];

const practiceAreas = [
  { label: "Constitutional Law", slug: "constitutional-law" },
  { label: "Civil Law", slug: "civil-law" },
  { label: "Criminal Law", slug: "criminal-law" },
  {
    label: "Corporate & Commercial Law",
    slug: "corporate-commercial-law",
  },
  {
    label: "Real Estate & Property Law",
    slug: "real-estate-property-law",
  },
  { label: "Family Law", slug: "family-law" },
  { label: "Dispute Resolution", slug: "dispute-resolution" },
  {
    label: "Regulatory & Compliance",
    slug: "regulatory-compliance",
  },
  {
    label: "Supreme Court Litigation & SLPs",
    slug: "supreme-court-litigation-slps",
  },
];

const offices = [
  {
    city: "Bengaluru",
    type: "Head Office",
    address:
      "No. 319/3, 5th Floor, 20th C Main Road, 80 Feet Road, Opp. Indoor Stadium, Koramangala 8th Block, Bengaluru 560095",
  },
  {
    city: "Hyderabad",
    type: "Branch Office",
    address:
      "No. 21/898, Petlabruz, Purnapul, Hyderabad 500002",
  },
  {
    city: "Pune",
    type: "Branch Office",
    address:
      "No. 107/2, Tophakhana, Shivajinagar, Pune 411005",
  },
  {
    city: "Chennai",
    type: "Branch Office",
    address:
      "No. 04, George Town, Chennai 600104",
  },
];

const WHATSAPP_URL =
  "https://wa.me/918123838480?text=Hello%20Hari%20Om%20Legal%2C%20I%20would%20like%20to%20enquire%20about%20your%20legal%20services.";

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="hol-footer-link">
      <ArrowUpRight size={14} aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="hol-footer" id="footer">

      {/* Main information section */}

      <div className="hol-footer-main">
        <div className="hol-footer-container">

          <div className="hol-footer-grid">

            {/* Brand column */}

            <div className="hol-footer-brand">

              <Link
                to="/"
                className="hol-footer-logo-link"
                aria-label="Hari Om Legal homepage"
              >
                <img
                  src={logo}
                  alt="Hari Om Legal"
                  className="hol-footer-logo"
                  loading="lazy"
                />
              </Link>

              <p className="hol-footer-description">
                Legal counsel and representation guided by
                professional integrity, thoughtful advice and
                a commitment to our clients.
              </p>

              <div className="hol-footer-socials">
                <a
                  href="https://www.instagram.com/hari_om_legal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.linkedin.com/company/hari-om-legal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
              </div>

            </div>

            {/* Explore column */}

            <div className="hol-footer-column">

              <h3>Explore</h3>
              <span className="hol-footer-heading-line" />

              <ul>
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <FooterLink to={item.href}>
                      {item.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>

              <a
                href={certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="hol-footer-certificate"
              >
                <Scale size={16} />
                <span>Trademark Certificate</span>
                <ArrowUpRight size={14} />
              </a>

            </div>

            {/* Practice areas column */}

            <div className="hol-footer-column">

              <h3>Practice Areas</h3>
              <span className="hol-footer-heading-line" />

              <ul>
                {practiceAreas.map((area) => (
                  <li key={area.slug}>
                    <FooterLink
                      to={`/practice-areas/${area.slug}`}
                    >
                      {area.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>

            </div>

            {/* Contact column */}

            <div className="hol-footer-column hol-footer-contact">

              <h3>Contact Us</h3>
              <span className="hol-footer-heading-line" />

              <a
                href="tel:+918123838480"
                className="hol-footer-contact-item"
              >
                <span className="hol-footer-contact-icon">
                  <Phone size={17} />
                </span>

                <span className="hol-footer-contact-text">
                  <small>Call our office</small>
                  <strong>+91 81238 38480</strong>
                </span>
              </a>

              <a
                href="mailto:info@hariomlegal.in"
                className="hol-footer-contact-item"
              >
                <span className="hol-footer-contact-icon">
                  <Mail size={17} />
                </span>

                <span className="hol-footer-contact-text">
                  <small>Email us</small>
                  <strong>info@hariomlegal.in</strong>
                </span>
              </a>

              <div className="hol-footer-contact-item hol-footer-address">
                <span className="hol-footer-contact-icon">
                  <MapPin size={17} />
                </span>

                <span className="hol-footer-contact-text">
                  <small>Our presence</small>
                  <strong>Bengaluru, India</strong>
                </span>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hol-footer-whatsapp"
              >
                <FaWhatsapp />
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>

            </div>

          </div>

        </div>
      </div>

      {/* Office locations section */}

      <section className="hol-footer-offices" id="footer-offices">

        <div className="hol-footer-container">

          <div className="hol-footer-offices-header">

            <div className="hol-footer-offices-title">
              <span className="hol-footer-eyebrow">
                HARI OM LEGAL
              </span>

              <h3>Our Offices Across India</h3>

              <p>
                Accessible legal support across our office locations.
              </p>
            </div>

            <div className="hol-footer-city-count">
              <span>04</span>
              <small>CITIES</small>
            </div>

          </div>

          <div className="hol-footer-office-grid">

            {offices.map((office) => (
              <article
                className="hol-footer-office-card"
                key={office.city}
              >

                <div className="hol-footer-office-card-top">
                  <span className="hol-footer-office-icon">
                    <MapPin size={19} />
                  </span>

                  <span className="hol-footer-office-type">
                    {office.type}
                  </span>
                </div>

                <h4>{office.city}</h4>

                <p>{office.address}</p>

                <span className="hol-footer-office-bottom-line" />

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* Legal disclaimer and copyright */}

      <div className="hol-footer-legal">

        <div className="hol-footer-container">

          <div className="hol-footer-disclaimer">

            <span className="hol-footer-disclaimer-icon">
              <Scale size={23} />
            </span>

            <p>
              <strong>Legal Disclaimer</strong>
              <span>
                The information on this website is for general
                informational purposes only and does not constitute
                legal advice. Accessing this website does not by
                itself establish a lawyer client relationship.
              </span>
            </p>

          </div>

          <div className="hol-footer-bottom">

            <p>
              © {year} Hari Om Legal. All rights reserved.
            </p>

            <a
              href="#home"
              className="hol-footer-back-top"
            >
              <span>Back to top</span>
              <ArrowUpRight size={15} />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}
