
import React from "react";
import {
  Award,
  Scale,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./About.css";

const highlights = [
  {
    icon: Award,
    title: "Client Centric",
    subtitle: "Approach",
  },
  {
    icon: Scale,
    title: "Experienced",
    subtitle: "Legal Team",
  },
  {
    icon: ShieldCheck,
    title: "Result Oriented",
    subtitle: "Solutions",
  },
];

const About = () => {
  return (
    <section className="hol-about" id="about">

      <div className="hol-about-container">

        {/* LEFT IMAGE AREA */}

        <div className="hol-about-visual">

          <div className="hol-about-frame"></div>

          <div className="hol-about-image">
            <img
              src="/images/about-office.png"
              alt="Hari Om Legal office reception"
              loading="lazy"
            />
          </div>

        </div>

        {/* RIGHT CONTENT AREA */}

        <div className="hol-about-content">

          <div className="hol-about-label">
            <Eyebrow>ABOUT HARI OM LEGAL</Eyebrow>
          </div>

          <h2 className="hol-about-heading">
            A Trusted Legal Partner
            <br />
            For <span>Individuals And Businesses</span>
          </h2>

          <p className="hol-about-description">
            Hari Om Legal is a full service law firm committed to
            delivering practical, result oriented and ethical legal
            solutions. With a client first approach, we combine
            deep legal expertise with a clear understanding of
            business and personal needs.
          </p>

          {/* HIGHLIGHTS */}

          <div className="hol-about-highlights">

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="hol-about-highlight"
                  key={item.title}
                >
                  <div className="hol-about-highlight-icon">
                    <Icon />
                  </div>

                  <div className="hol-about-highlight-text">
                    <span>{item.title}</span>
                    <span>{item.subtitle}</span>
                  </div>
                </div>
              );
            })}

          </div>

          {/* BUTTONS */}

          <div className="hol-about-buttons">

            <Link
              to="/about"
              className="hol-about-primary-button"
            >
              <span>Know More About Us</span>
              <ArrowRight />
            </Link>

            <Link
              to="/services"
              className="hol-about-secondary-button"
            >
              Our Practice Areas
            </Link>

          </div>

        </div>

      </div>

      {/* SUBTLE LEGAL WATERMARK */}

      <div className="hol-about-watermark" aria-hidden="true">
        <Scale />
      </div>

    </section>
  );
};

export default About;
