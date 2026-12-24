
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Scale,
  User2Icon,
  House,
  Users,
  Copyright,
  HardHat,
  Layers3,
  ArrowRight,
  Trophy,
  ShieldCheck,
  MapPin,
  CalendarDays,
} from "lucide-react";

import "./PracticeAreas.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const practiceAreas = [
  {
    id: "corporate-commercial",
    icon: Building2,
    title: "Corporate & Commercial Law",
    description:
      "Legal support for businesses, contracts, compliance and corporate governance.",
    path: "/practice-areas/corporate-commercial-law",
  },
  {
    id: "civil-litigation",
    icon: Scale,
    title: "Civil Litigation",
    description:
      "Representation in a wide range of civil disputes and legal proceedings.",
    path: "/practice-areas/civil-litigation",
  },
  {
    id: "criminal-law",
    icon: User2Icon,
    title: "Criminal Law",
    description:
      "Defence, advisory and representation in criminal matters at all levels.",
    path: "/practice-areas/criminal-law",
  },
  {
    id: "property-real-estate",
    icon: House,
    title: "Property & Real Estate Law",
    description:
      "Legal assistance for property transactions, title disputes and real estate matters.",
    path: "/practice-areas/property-real-estate-law",
  },
  {
    id: "family-matrimonial",
    icon: Users,
    title: "Family & Matrimonial Law",
    description:
      "Guidance and representation in marriage, divorce, custody and related family matters.",
    path: "/practice-areas/family-matrimonial-law",
  },
  {
    id: "intellectual-property",
    icon: Copyright,
    title: "Intellectual Property Rights",
    description:
      "Protection and enforcement of trademarks, copyrights, patents and other IP rights.",
    path: "/practice-areas/intellectual-property-rights",
  },
  {
    id: "employment-labour",
    icon: HardHat,
    title: "Employment & Labour Law",
    description:
      "Advisory and dispute resolution for employers and employees on labour and industrial matters.",
    path: "/practice-areas/employment-labour-law",
  },
  {
    id: "other-legal-matters",
    icon: Layers3,
    title: "Other Legal Matters",
    description:
      "Legal solutions for regulatory, compliance and various other specialised matters.",
    path: "/practice-areas/other-legal-matters",
  },
];

const highlights = [
  {
    icon: Trophy,
    title: "25+ Years",
    description: "of Professional Experience",
  },
  {
    icon: Users,
    title: "Experienced",
    description: "& Dedicated Legal Team",
  },
  {
    icon: ShieldCheck,
    title: "Client Centric",
    description: "& Confidential Approach",
  },
  {
    icon: MapPin,
    title: "Pan India",
    description: "Presence with Multiple Offices",
  },
];

const PracticeAreas = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = root.querySelectorAll("[data-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="hol-practice-page" ref={pageRef}>

      {/* HERO */}

      <section className="hol-practice-hero">
        <div className="hol-practice-hero-image" />
        <div className="hol-practice-hero-overlay" />

        <div className="hol-practice-hero-content">

          <div data-reveal="up">
            <Eyebrow>OUR PRACTICE AREAS</Eyebrow>
          </div>

          <h1 data-reveal="up">
            Comprehensive
            <br />
            Legal <span>Services</span>
          </h1>

          <p data-reveal="up">
            A wide range of legal expertise to address
            the diverse needs of individuals, businesses
            and institutions.
          </p>

        </div>
      </section>

      {/* PRACTICE AREA CARDS */}

      <section className="hol-practice-section">

        <div
          className="hol-practice-section-heading"
          data-reveal="up"
        >
          <Eyebrow>OUR PRACTICE AREAS</Eyebrow>

          <h2>
            Our <span>Practice Areas</span>
          </h2>

          <p>
            Expert legal solutions across key practice areas,
            delivered with experience, strategy and a
            client first approach.
          </p>
        </div>

        <div className="hol-practice-grid">

          {practiceAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article
                className="hol-practice-card"
                key={area.id}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${(index % 4) * 90}ms`,
                }}
              >

                <div className="hol-practice-card-icon">
                  <Icon />
                </div>

                <div className="hol-practice-card-divider" />

                <div className="hol-practice-card-content">
                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </div>

                <Link
                  to={area.path}
                  className="hol-practice-card-arrow"
                  aria-label={`Explore ${area.title}`}
                >
                  <ArrowRight />
                </Link>

              </article>
            );
          })}

        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="hol-practice-highlights">

        <div
          className="hol-practice-highlight-heading"
          data-reveal="left"
        >
          <h2>
            Why Choose
            <br />
            <span>Hari Om Legal?</span>
          </h2>
        </div>

        <div className="hol-practice-highlight-list">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hol-practice-highlight"
                key={item.title}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${index * 100}ms`,
                }}
              >
                <Icon className="hol-practice-highlight-icon" />

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* CONSULTATION CTA */}

      <section className="hol-practice-cta">

        <div className="hol-practice-cta-image" />
        <div className="hol-practice-cta-overlay" />

        <div className="hol-practice-cta-inner">

          <div
            className="hol-practice-cta-icon"
            data-reveal="left"
          >
            <Scale />
          </div>

          <div
            className="hol-practice-cta-title"
            data-reveal="up"
          >
            <h2>
              Need Legal Advice for
              <br />
              Your Specific Matter?
            </h2>
          </div>

          <div
            className="hol-practice-cta-copy"
            data-reveal="right"
          >
            <p>
              Book a consultation with our legal experts
              and get the right guidance for your case.
            </p>
          </div>

          <Link
            to="/book-consultation"
            className="hol-practice-cta-button"
          >
            <CalendarDays />
            Book a Consultation
            <ArrowRight />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default PracticeAreas;
