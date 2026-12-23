
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import logo from "../../assets/hol-logo.png";
import "./Navbar.css";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Practice Areas", to: "/practice-areas" },
  { name: "Our Approach", to: "/approach" },
  { name: "Team", to: "/our-team" },
  { name: "Our Offices", to: "/offices" },
  { name: "Contact", to: "/contact" },
];

const practiceLinks = [
  {
    name: "Constitutional Law",
    to: "/practice-areas/constitutional-law",
  },
  {
    name: "Civil Law",
    to: "/practice-areas/civil-law",
  },
  {
    name: "Criminal Law",
    to: "/practice-areas/criminal-law",
  },
  {
    name: "Corporate & Commercial Law",
    to: "/practice-areas/corporate-commercial-law",
  },
  {
    name: "Real Estate & Property Law",
    to: "/practice-areas/real-estate-property-law",
  },
  {
    name: "Family Law",
    to: "/practice-areas/family-law",
  },
  {
    name: "Dispute Resolution",
    to: "/practice-areas/dispute-resolution",
  },
  {
    name: "Regulatory & Compliance",
    to: "/practice-areas/regulatory-compliance",
  },
  {
    name: "Supreme Court Litigation & SLPs",
    to: "/practice-areas/supreme-court-litigation-slps",
  },
];

const WHATSAPP = "https://wa.me/918123838480";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setPracticeOpen(false);
  };

  const isPracticeActive = () => {
    return (
      location.pathname === "/practice-areas" ||
      location.pathname.startsWith("/practice-areas/")
    );
  };

  const isActive = (item) => {
    const pathname = location.pathname;
    const hash = location.hash;

    if (item.to === "/") {
      return pathname === "/" && !hash;
    }

    if (item.to === "/practice-areas") {
      return isPracticeActive();
    }

    if (item.to === "/about") {
      return pathname === "/about";
    }

    if (item.to === "/approach") {
      return (
        pathname === "/approach" ||
        (pathname === "/" && hash === "#approach")
      );
    }

    return pathname === item.to;
  };

  return (
    <header className="hol-navbar">

      <div className="hol-navbar-inner">

        {/* Brand Logo */}

        <Link
          to="/"
          className="hol-brand"
          onClick={closeMenu}
          aria-label="Hari Om Legal homepage"
        >
          <img
            src={logo}
            alt="Hari Om Legal"
            className="hol-brand-logo"
          />
        </Link>

        {/* Desktop Navigation */}

        <nav
          className="hol-desktop-nav"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => {

            if (item.to === "/practice-areas") {
              return (
                <div
                  className="hol-nav-dropdown"
                  key={item.to}
                >
                  <Link
                    to={item.to}
                    className={`hol-nav-link ${
                      isActive(item) ? "hol-nav-active" : ""
                    }`}
                    aria-haspopup="true"
                  >
                    {item.name}

                    <span className="hol-nav-chevron" />
                  </Link>

                  <div className="hol-dropdown-menu">
                    {practiceLinks.map((practice) => (
                      <Link
                        key={practice.to}
                        to={practice.to}
                        className={`hol-dropdown-link ${
                          location.pathname === practice.to
                            ? "hol-dropdown-active"
                            : ""
                        }`}
                      >
                        <span>{practice.name}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`hol-nav-link ${
                  isActive(item) ? "hol-nav-active" : ""
                }`}
                aria-current={
                  isActive(item) ? "page" : undefined
                }
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Consultation CTA */}

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="hol-nav-cta"
        >
          <span className="hol-cta-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
              <path d="M9 9a1 1 0 0 1 1-1h.5l1 2-1 1a5 5 0 0 0 2.5 2.5l1-1 2 1v.5a1 1 0 0 1-1 1A7 7 0 0 1 9 9z" />
            </svg>
          </span>

          <span className="hol-cta-text">
            Consult an Expert
          </span>

          <ArrowUpRight
            size={17}
            className="hol-cta-arrow"
          />
        </a>

        {/* Mobile Menu Toggle */}

        <button
          type="button"
          className="hol-menu-toggle"
          onClick={() => {
            setMenuOpen((open) => !open);
            setPracticeOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="hol-mobile-menu"
        >
          {menuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}

      <div
        id="hol-mobile-menu"
        className={`hol-mobile-menu ${
          menuOpen ? "is-open" : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav
          className="hol-mobile-nav"
          aria-label="Mobile navigation"
        >

          {navLinks.map((item) => {

            if (item.to === "/practice-areas") {
              return (
                <div
                  className="hol-mobile-dropdown"
                  key={item.to}
                >
                  <div className="hol-mobile-practice-header">

                    <Link
                      to={item.to}
                      className={`hol-mobile-link ${
                        isActive(item) ? "hol-nav-active" : ""
                      }`}
                      onClick={closeMenu}
                    >
                      <span>{item.name}</span>
                    </Link>

                    <button
                      type="button"
                      className={`hol-mobile-dropdown-toggle ${
                        practiceOpen ? "is-open" : ""
                      }`}
                      onClick={() =>
                        setPracticeOpen((open) => !open)
                      }
                      aria-label="Toggle practice areas"
                      aria-expanded={practiceOpen}
                    >
                      <span className="hol-nav-chevron" />
                    </button>

                  </div>

                  <div
                    className={`hol-mobile-submenu ${
                      practiceOpen ? "is-open" : ""
                    }`}
                  >
                    {practiceLinks.map((practice) => (
                      <Link
                        key={practice.to}
                        to={practice.to}
                        className={`hol-mobile-submenu-link ${
                          location.pathname === practice.to
                            ? "hol-submenu-active"
                            : ""
                        }`}
                        onClick={closeMenu}
                      >
                        <span>{practice.name}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>

                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`hol-mobile-link ${
                  isActive(item) ? "hol-nav-active" : ""
                }`}
                onClick={closeMenu}
              >
                <span>{item.name}</span>
                <ArrowUpRight size={17} />
              </Link>
            );
          })}

          {/* Mobile Consultation Button */}

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hol-mobile-cta"
            onClick={closeMenu}
          >
            <span>Consult an Expert</span>
            <ArrowUpRight size={18} />
          </a>

        </nav>
      </div>

    </header>
  );
}
