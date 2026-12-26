
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Scale,
  ShieldCheck,
  Coins,
  Handshake,
  UsersRound,
  FileText,
  Landmark,
  Target,
  Search,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./CivilLitigation.css";

const highlights = [
  {
    title: "Strategic",
    subtitle: "Legal Advice",
    icon: ShieldCheck,
  },
  {
    title: "Experienced",
    subtitle: "Litigation Team",
    icon: UsersRound,
  },
  {
    title: "Court",
    subtitle: "Representation",
    icon: Scale,
  },
  {
    title: "Focused on",
    subtitle: "Practical Resolution",
    icon: Target,
  },
];

const services = [
  {
    number: "01",
    title: "Property Disputes",
    description:
      "Legal assistance in property ownership, possession and related disputes.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Civil Suits",
    description:
      "Representation and assistance in civil proceedings.",
    icon: Scale,
  },
  {
    number: "03",
    title: "Injunction Matters",
    description:
      "Guidance in matters involving interim and permanent injunctions.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Recovery Proceedings",
    description:
      "Assistance in recovery claims and related civil remedies.",
    icon: Coins,
  },
  {
    number: "05",
    title: "Contractual Disputes",
    description:
      "Support in disputes arising from contractual obligations.",
    icon: Handshake,
  },
  {
    number: "06",
    title: "Mediation & Settlement",
    description:
      "Assistance in exploring appropriate settlement and mediation processes.",
    icon: UsersRound,
  },
];

const benefits = [
  "In depth analysis of facts and documents",
  "Clear explanation of legal options",
  "Structured and well prepared representation",
  "Focus on practical and timely resolution",
];

function CivilLitigation() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".hol-civil-reveal"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hol-civil-visible");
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
    <div className="hol-civil-page">

      {/* Breadcrumb */}

      <div className="hol-civil-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/our-practices">Our Practices</Link>
        <span>/</span>
        <span>Civil Litigation & Dispute Resolution</span>
      </div>

      {/* Hero Section */}

      <section className="hol-civil-hero">

        <div className="hol-civil-hero-content hol-civil-reveal">
          <Eyebrow>PRACTICE AREA 02</Eyebrow>

          <h1>
            Civil Litigation &amp;
            <span>Dispute Resolution</span>
          </h1>

          <p>
            Strategic legal representation and practical guidance
            for civil suits, property disputes, injunctions, recovery
            matters and alternative dispute resolution. We help you
            protect your rights and work towards a timely and
            effective resolution.
          </p>

          <Link
            to="/book-consultation"
            className="hol-civil-primary-btn"
          >
            Book a Consultation
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hol-civil-hero-image hol-civil-reveal">
          <img
            src="/images/civil-litigation/civil-hero.jpg"
            alt="Judge gavel and civil law books"
          />
        </div>

        <div className="hol-civil-hero-curve">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0 70 C360 5 900 5 1440 35 L1440 100 L0 100 Z" />
          </svg>
        </div>

      </section>

      {/* Highlights */}

      <section className="hol-civil-highlights">

        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className="hol-civil-highlight hol-civil-reveal"
              key={item.title}
              style={{
                "--reveal-delay": `${index * 100}ms`,
              }}
            >
              <Icon size={39} strokeWidth={1.7} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </div>
          );
        })}

      </section>

      {/* About Practice */}

      <section className="hol-civil-about">

        <div className="hol-civil-about-image hol-civil-reveal">

          <img
            src="/images/civil-litigation/civil-about.jpg"
            alt="Property law and civil dispute legal assistance"
          />

          <span className="hol-civil-image-corner hol-civil-corner-one" />
          <span className="hol-civil-image-corner hol-civil-corner-two" />

        </div>

        <div className="hol-civil-about-content hol-civil-reveal">

          <Eyebrow>ABOUT OUR PRACTICE</Eyebrow>

          <h2>
            A Structured Approach to
            <span>Civil Disputes</span>
          </h2>

          <p>
            Civil disputes can involve complex facts, documentation
            and legal procedures. We assist clients in understanding
            their legal position, evaluating available remedies and
            navigating the litigation or dispute resolution process
            with clarity and strategy.
          </p>

          <Link to="/contact" className="hol-civil-text-link">
            Discuss Your Matter
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* Services */}

      <section className="hol-civil-services">

        <div className="hol-civil-section-heading hol-civil-reveal">

          <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

          <h2>
            How We Can <span>Assist You</span>
          </h2>

          <p>
            Assistance across civil litigation and dispute
            resolution matters.
          </p>

        </div>

        <div className="hol-civil-service-grid">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                className="hol-civil-service-card hol-civil-reveal"
                key={service.number}
                style={{
                  "--reveal-delay": `${(index % 3) * 100}ms`,
                }}
              >

                <div className="hol-civil-service-icon">
                  <Icon size={35} strokeWidth={1.7} />
                </div>

                <div className="hol-civil-service-content">

                  <span>{service.number}</span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="hol-civil-card-line" />

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* Why Hari Om Legal */}

      <section className="hol-civil-why">

        <div className="hol-civil-why-content hol-civil-reveal">

          <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

          <h2>
            Effective Dispute Resolution
            <span>With Clarity</span>
          </h2>

          <p>
            We combine legal knowledge, careful analysis and a
            practical approach to help clients resolve civil
            disputes efficiently, whether through litigation,
            negotiation or alternative dispute resolution.
          </p>

        </div>

        <div className="hol-civil-benefits hol-civil-reveal">

          {benefits.map((benefit) => (
            <div className="hol-civil-benefit" key={benefit}>

              <span>
                <ShieldCheck size={19} />
              </span>

              <p>{benefit}</p>

            </div>
          ))}

        </div>

        <div className="hol-civil-justice-image hol-civil-reveal">

          <img
            src="/images/civil-litigation/lady-justice.png"
            alt="Lady Justice statue representing fairness"
          />

        </div>

      </section>

      {/* Consultation CTA */}

      <section className="hol-civil-cta">

        <div className="hol-civil-cta-icon">
          <Scale size={55} strokeWidth={1.3} />
        </div>

        <div className="hol-civil-cta-content">

          <h2>
            Looking for Help With a Civil Dispute?
          </h2>

          <p>
            Connect with Hari Om Legal to discuss your matter
            and understand the available legal process.
          </p>

        </div>

        <Link
          to="/book-consultation"
          className="hol-civil-cta-btn"
        >
          Book a Consultation
          <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  );
}

export default CivilLitigation;
