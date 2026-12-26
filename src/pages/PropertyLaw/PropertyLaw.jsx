
import React, { useEffect } from "react";
import {
  Building2,
  FileCheck2,
  Files,
  SearchCheck,
  Scale,
  Handshake,
  ClipboardCheck,
  Landmark,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./PropertyLaw.css";

const highlights = [
  {
    icon: <Building2 />,
    title: "Property Disputes",
  },
  {
    icon: <SearchCheck />,
    title: "Title Verification",
  },
  {
    icon: <Files />,
    title: "Documentation Support",
  },
  {
    icon: <ShieldCheck />,
    title: "Legal Due Diligence",
  },
];

const services = [
  {
    number: "01",
    icon: <Building2 />,
    title: "Property Transactions",
    description:
      "Legal assistance for property transactions, including sale, purchase and transfer related documentation.",
  },
  {
    number: "02",
    icon: <SearchCheck />,
    title: "Title Search & Verification",
    description:
      "Review of available property records and title documents to help identify potential legal concerns.",
  },
  {
    number: "03",
    icon: <FileCheck2 />,
    title: "Property Documentation",
    description:
      "Drafting and review of property related agreements, deeds and supporting legal documents.",
  },
  {
    number: "04",
    icon: <Scale />,
    title: "Property Dispute Resolution",
    description:
      "Legal representation and assistance in property disputes, ownership claims and related proceedings.",
  },
  {
    number: "05",
    icon: <Landmark />,
    title: "Real Estate & RERA Matters",
    description:
      "Legal assistance in applicable real estate regulatory matters and related disputes.",
  },
  {
    number: "06",
    icon: <ClipboardCheck />,
    title: "Legal Advisory & Compliance",
    description:
      "Practical legal guidance on property matters, documentation requirements and applicable compliance.",
  },
];

const reasons = [
  "In depth property due diligence",
  "Clear and enforceable documentation",
  "Effective dispute resolution",
  "Practical and client focused advice",
];

const PropertyLaw = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".hol-property-reveal");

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
    <main className="hol-property-page">

      {/* HERO SECTION */}
      <section className="hol-property-hero">
        <div className="hol-property-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/practice-areas">Practice Areas</a>
          <span>/</span>
          <span>Property Law</span>
        </div>

        <div className="hol-property-hero-grid">
          <div className="hol-property-hero-content hol-property-reveal">
            <Eyebrow>PRACTICE AREA 06</Eyebrow>

            <h1>
              Property Law <br />
              <span>& Real Estate</span>
            </h1>

            <p>
              Thoughtful legal guidance for property transactions,
              documentation, ownership concerns and real estate disputes.
              Protecting your property interests through informed legal
              assistance.
            </p>

            <a href="/contact" className="hol-property-primary-btn">
              Discuss Your Property Matter
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hol-property-hero-image hol-property-reveal">
            <img
              src="/images/property-law/property-hero.jpg"
              alt="Property documents and modern real estate architecture"
            />
            <div className="hol-property-image-caption">
              <span>PROPERTY LAW</span>
              <span>REAL ESTATE ADVISORY</span>
            </div>
          </div>
        </div>
      </section>

      {/* CURVED DIVIDER */}
      <div className="hol-property-divider">
        <svg viewBox="0 0 1440 75" preserveAspectRatio="none">
          <path
            d="M0,20 C360,85 1080,85 1440,20 L1440,75 L0,75 Z"
            fill="#c62828"
          />
        </svg>
      </div>

      {/* HIGHLIGHTS */}
      <section className="hol-property-highlights">
        <div className="hol-property-highlight-grid">
          {highlights.map((item, index) => (
            <div
              className="hol-property-highlight hol-property-reveal"
              key={item.title}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="hol-property-highlight-icon">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="hol-property-about">
        <div className="hol-property-about-grid">
          <div className="hol-property-about-image hol-property-reveal">
            <img
              src="/images/property-law/property-about.jpg"
              alt="Modern residential property architecture"
            />
            <div className="hol-property-about-image-label">
              LEGAL GUIDANCE FOR PROPERTY MATTERS
            </div>
          </div>

          <div className="hol-property-about-content hol-property-reveal">
            <Eyebrow>OUR PROPERTY LAW PRACTICE</Eyebrow>

            <h2>
              Reliable Legal Support for Your{" "}
              <span>Property Matters</span>
            </h2>

            <p>
              Property matters often involve important financial interests,
              documentation and legal considerations. Having appropriate
              legal guidance can help individuals and businesses understand
              their rights and responsibilities.
            </p>

            <p>
              Hari Om Legal provides legal assistance across property
              transactions, documentation, title related concerns and
              property disputes, with attention to the requirements of
              each matter.
            </p>

            <a href="/contact" className="hol-property-text-link">
              Speak With Our Legal Team
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="hol-property-services">
        <div className="hol-property-section-heading hol-property-reveal">
          <Eyebrow>WHAT WE DO</Eyebrow>
          <h2>
            Our Property Law <span>Services</span>
          </h2>
          <p>
            Legal assistance for property ownership, transactions,
            documentation and real estate related matters.
          </p>
        </div>

        <div className="hol-property-service-grid">
          {services.map((service, index) => (
            <article
              className="hol-property-service-card hol-property-reveal"
              key={service.number}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="hol-property-card-top">
                <span className="hol-property-service-number">
                  {service.number}
                </span>
                <div className="hol-property-service-icon">
                  {service.icon}
                </div>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <a href="/contact" aria-label={`Enquire about ${service.title}`}>
                <span>Enquire Now</span>
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="hol-property-why">
        <div className="hol-property-why-grid">
          <div className="hol-property-why-content hol-property-reveal">
            <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

            <h2>
              A Trusted Partner for Your{" "}
              <span>Property Rights</span>
            </h2>

            <p>
              Property related legal matters require careful attention to
              documents, ownership records and applicable laws. Our approach
              focuses on understanding the matter and providing practical
              legal assistance.
            </p>

            <div className="hol-property-reason-list">
              {reasons.map((reason) => (
                <div className="hol-property-reason" key={reason}>
                  <CheckCircle2 size={18} />
                  <span>{reason}</span>
                </div>
              ))}
            </div>

            <a href="/about" className="hol-property-outline-btn">
              Know More About Us
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hol-property-why-image hol-property-reveal">
            <img
              src="/images/property-law/property-justice.jpg"
              alt="Legal scales and law books"
            />
            <div className="hol-property-why-image-overlay">
              <Scale size={32} />
              <span>LEGAL CLARITY. INFORMED DECISIONS.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hol-property-cta">
        <div className="hol-property-cta-content hol-property-reveal">
          <Eyebrow>LET US ASSIST YOU</Eyebrow>

          <h2>
            Need Legal Assistance for a{" "}
            <span>Property Matter?</span>
          </h2>

          <p>
            Connect with Hari Om Legal to discuss your property related
            legal concerns and understand the available course of action.
          </p>

          <a href="/contact" className="hol-property-cta-btn">
            Contact Our Legal Team
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

    </main>
  );
};

export default PropertyLaw;
