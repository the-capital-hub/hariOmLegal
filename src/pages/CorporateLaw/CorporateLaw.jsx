
import React, { useEffect } from "react";
import {
  Handshake,
  Users,
  ShieldCheck,
  ChartNoAxesCombined,
  Building2,
  ClipboardCheck,
  FilePenLine,
  BriefcaseBusiness,
  Scale,
  Check,
  ArrowRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./CorporateLaw.css";

const highlights = [
  {
    icon: Handshake,
    title: "Business Focused",
    subtitle: "Legal Solutions",
  },
  {
    icon: Users,
    title: "Experienced",
    subtitle: "Corporate Team",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory",
    subtitle: "Compliance Support",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Growth Oriented",
    subtitle: "Advisory",
  },
];

const services = [
  {
    number: "01",
    icon: Building2,
    title: "Company Formation",
    description:
      "Incorporation, structuring and registrations for businesses.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Regulatory Compliance",
    description:
      "Ongoing legal compliance under applicable corporate laws.",
  },
  {
    number: "03",
    icon: FilePenLine,
    title: "Contracts & Agreements",
    description:
      "Drafting, review and negotiation of commercial contracts.",
  },
  {
    number: "04",
    icon: Users,
    title: "Corporate Governance",
    description:
      "Advisory on board, policies and statutory requirements.",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    title: "Investments & Transactions",
    description:
      "Legal support for investments, joint ventures and business deals.",
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Risk & Dispute Management",
    description:
      "Proactive legal advice and representation in corporate disputes.",
  },
];

const benefits = [
  "Practical and business aligned advice",
  "Support across the corporate lifecycle",
  "Focus on compliance and risk management",
  "Responsive and solution oriented approach",
];

const CorporateLaw = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".hol-corporate-reveal"
    );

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
    <main className="hol-corporate-page">

      {/* Hero Section */}

      <section className="hol-corporate-hero">
        <div className="hol-corporate-hero-image" />

        <div className="hol-corporate-hero-overlay" />

        <div className="hol-corporate-container hol-corporate-hero-content">

          <div className="hol-corporate-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/practice-areas">Our Practices</a>
            <span>/</span>
            <strong>Corporate Law &amp; Advisory</strong>
          </div>

          <div className="hol-corporate-hero-text">
            <Eyebrow>PRACTICE AREA 03</Eyebrow>

            <h1>
              Corporate Law &amp;
              <span>Advisory</span>
            </h1>

            <p>
              Comprehensive legal support for businesses, from
              company formation and regulatory compliance to
              contracts, governance and ongoing advisory. We help
              businesses operate with legal clarity, manage risks
              and achieve their growth objectives.
            </p>

            <a
              href="/contact"
              className="hol-corporate-button"
            >
              Book a Consultation
              <ArrowRight size={19} />
            </a>
          </div>
        </div>

        <div className="hol-corporate-curve">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 75 C350 -5 780 115 1440 0 L1440 35 C850 145 350 40 0 100 Z"
              fill="#B5121B"
            />
          </svg>
        </div>
      </section>

      {/* Highlights */}

      <section className="hol-corporate-highlights">
        <div className="hol-corporate-container hol-corporate-highlight-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hol-corporate-highlight hol-corporate-reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Icon size={43} strokeWidth={1.5} />

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Section */}

      <section className="hol-corporate-about">
        <div className="hol-corporate-container hol-corporate-about-grid">

          <div className="hol-corporate-about-image hol-corporate-reveal">
            <img
              src="/images/corporate-law/corporate-about.jpg"
              alt="Corporate legal consultation meeting room"
              loading="lazy"
            />
            <span className="hol-corporate-image-frame" />
          </div>

          <div className="hol-corporate-about-content hol-corporate-reveal">
            <Eyebrow>ABOUT OUR PRACTICE</Eyebrow>

            <h2>
              Legal Support for Businesses at{" "}
              <span>Every Stage</span>
            </h2>

            <p>
              We work with start ups, growing businesses and
              established companies on a wide range of corporate
              law matters. Our approach is practical, solution
              oriented and aligned with your business goals,
              ensuring legal compliance and long term stability.
            </p>

            <a href="/contact" className="hol-corporate-text-link">
              Discuss Your Requirement
              <ArrowRight size={19} />
            </a>
          </div>

        </div>
      </section>

      {/* Services Section */}

      <section className="hol-corporate-services">
        <div className="hol-corporate-container">

          <div className="hol-corporate-section-heading hol-corporate-reveal">
            <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

            <h2>
              Our Corporate Law <span>Services</span>
            </h2>

            <p>
              End to end legal support for corporate, commercial
              and business matters.
            </p>
          </div>

          <div className="hol-corporate-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="hol-corporate-service-card hol-corporate-reveal"
                  key={service.number}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="hol-corporate-service-icon">
                    <Icon size={45} strokeWidth={1.5} />
                  </div>

                  <div className="hol-corporate-service-content">
                    <span>{service.number}</span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="hol-corporate-card-line" />
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}

      <section className="hol-corporate-why">
        <div className="hol-corporate-container hol-corporate-why-grid">

          <div className="hol-corporate-why-content hol-corporate-reveal">
            <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

            <h2>
              A Trusted Corporate
              <span>Legal Partner</span>
            </h2>

            <p>
              We combine legal expertise with a practical
              understanding of business needs, offering clear
              advice, actionable solutions and reliable support
              for long term success.
            </p>
          </div>

          <div className="hol-corporate-benefits hol-corporate-reveal">
            {benefits.map((benefit) => (
              <div
                className="hol-corporate-benefit"
                key={benefit}
              >
                <span>
                  <Check size={17} strokeWidth={3} />
                </span>

                <p>{benefit}</p>
              </div>
            ))}
          </div>

          <div className="hol-corporate-justice-image">
            <img
              src="/images/corporate-law/lady-justice.png"
              alt="Lady Justice statue"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* CTA Section */}

      <section className="hol-corporate-cta">
        <div className="hol-corporate-container hol-corporate-cta-inner">

          <div className="hol-corporate-cta-icon">
            <Scale size={57} strokeWidth={1.2} />
          </div>

          <div className="hol-corporate-cta-content">
            <h2>Need Corporate Legal Advisory?</h2>

            <p>
              Connect with Hari Om Legal to discuss your business
              needs and get the right legal guidance.
            </p>
          </div>

          <a href="/contact" className="hol-corporate-cta-button">
            Book a Consultation
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
};

export default CorporateLaw;
