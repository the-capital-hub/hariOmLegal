
import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const highlights = [
  {
    icon: "landmark",
    title: "Trusted",
    subtitle: "Legal Advisory",
  },
  {
    icon: "scale",
    title: "Strong",
    subtitle: "Representation",
  },
  {
    icon: "handshake",
    title: "Dispute",
    subtitle: "Resolution",
  },
  {
    icon: "shield",
    title: "Client",
    subtitle: "Focused",
  },
];

const Icon = ({ type }) => {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const drawings = {
    landmark: (
      <>
        <path d="M5 17 24 6l19 11H5Z" />
        <path d="M9 20v17M17 20v17M31 20v17M39 20v17M5 41h38M8 37h32" />
      </>
    ),
    scale: (
      <>
        <path d="M24 7v33M12 14h24M24 7l-3 3h6l-3-3Z" />
        <path d="m12 14-8 14h16l-8-14ZM36 14l-8 14h16l-8-14Z" />
        <path d="M17 41h14" />
      </>
    ),
    handshake: (
      <>
        <path d="m5 19 9-8 8 3 5-2 16 10-8 12-10-6-6 4-14-13Z" />
        <path d="m14 11 7-5 10 3 5 7M19 18l9 8M14 24l7 7M29 20l-5 5" />
      </>
    ),
    shield: (
      <>
        <path d="M24 5 40 11v11c0 11-7 17-16 22C15 39 8 33 8 22V11l16-6Z" />
        <path d="m16 24 6 6 11-12" />
      </>
    ),
  };

  return <svg {...common}>{drawings[type]}</svg>;
};

const Hero = () => {
  return (
    <section className="hol-hero">
      <div className="hol-hero-bg" />

      <div className="hol-hero-inner">
        <div className="hol-hero-copy">
          <div className="hol-hero-eyebrow">
            <Eyebrow>A MULTI CITY LAW FIRM</Eyebrow>
          </div>

          <div className="hol-hero-heading-wrap">
            <span className="hol-hero-kicker">
              LEGAL EXPERTISE. CLIENT COMMITMENT.
            </span>

            <h1 className="hol-hero-heading">
              Trusted Legal
              <br />
              Guidance.
              <br />
              <span>Strategic Representation.</span>
            </h1>
          </div>

          <p className="hol-hero-description">
            Comprehensive, client focused legal services for
            individuals, businesses and organisations. Dedicated
            to protecting rights, resolving disputes and providing
            dependable legal guidance.
          </p>

          <div className="hol-hero-highlights">
            {highlights.map((item) => (
              <div className="hol-hero-highlight" key={item.title}>
                <div className="hol-hero-highlight-icon">
                  <Icon type={item.icon} />
                </div>

                <div className="hol-hero-highlight-copy">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hol-hero-buttons">
            <Link to="/contact" className="hol-hero-btn-primary">
              <span>Book a Consultation</span>
              <span className="hol-hero-btn-arrow">↗</span>
            </Link>

            <Link to="/services" className="hol-hero-btn-secondary">
              Explore Our Practices
              <span className="hol-hero-btn-arrow">↗</span>
            </Link>
          </div>

          <div className="hol-hero-offices">
            <span className="hol-hero-offices-label">
              OUR LOCATIONS
            </span>

            <span className="hol-hero-office-name">Bengaluru</span>
            <span className="hol-hero-office-separator" />
            <span className="hol-hero-office-name">Pune</span>
            <span className="hol-hero-office-separator" />
            <span className="hol-hero-office-name">Hyderabad</span>
            <span className="hol-hero-office-separator" />
            <span className="hol-hero-office-name">Chennai</span>
          </div>
        </div>

        <div className="hol-hero-art">
          <div className="hol-hero-art-glow" />

          <div className="hol-hero-art-frame">
            <img
              src="/images/about-justice.png"
              alt="Lady Justice statue representing fairness and legal integrity"
              className="hol-hero-art-image"
            />

            <div className="hol-hero-art-overlay" />
          </div>

          <div className="hol-hero-art-caption">
            <span className="hol-hero-caption-line" />
            <div>
              <strong>JUSTICE. INTEGRITY. TRUST.</strong>
              <span>Committed to your legal interests</span>
            </div>
          </div>

          <div className="hol-hero-art-number">01</div>
        </div>
      </div>

      <div className="hol-hero-bottom-accent" />
    </section>
  );
};

export default Hero;
