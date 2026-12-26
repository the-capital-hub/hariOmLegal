
import React, { useEffect } from "react";
import {
  Handshake,
  FilePenLine,
  Users,
  ShieldCheck,
  Search,
  Truck,
  ChartNoAxesCombined,
  Network,
  Gavel,
  Scale,
  Check,
  ArrowRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./CommercialLaw.css";

const highlights = [
  {
    icon: Handshake,
    title: "Commercial",
    subtitle: "Agreements",
  },
  {
    icon: FilePenLine,
    title: "Contract",
    subtitle: "Drafting",
  },
  {
    icon: Users,
    title: "Negotiation",
    subtitle: "Support",
  },
  {
    icon: ShieldCheck,
    title: "Dispute",
    subtitle: "Prevention",
  },
];

const services = [
  {
    number: "01",
    icon: FilePenLine,
    title: "Commercial Agreement Drafting",
    description:
      "Drafting clear, enforceable and business focused agreements.",
  },
  {
    number: "02",
    icon: Search,
    title: "Contract Review & Negotiation",
    description:
      "Review, risk assessment and negotiation of commercial contracts.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Vendor and Supplier Agreements",
    description:
      "Drafting and managing agreements with vendors, suppliers and service providers.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Business Transactions",
    description:
      "Legal support for commercial deals, investments and business arrangements.",
  },
  {
    number: "05",
    icon: Network,
    title: "Partnership and Joint Venture Agreements",
    description:
      "Structuring, drafting and advising on partnerships and joint ventures.",
  },
  {
    number: "06",
    icon: Gavel,
    title: "Contractual Dispute Resolution",
    description:
      "Legal advice and representation for disputes arising from commercial contracts.",
  },
];

const benefits = [
  "Clear and structured contract support",
  "Attention to commercial interests",
  "Practical risk identification",
  "Responsive legal guidance",
];

const CommercialLaw = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".hol-commercial-reveal"
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="hol-commercial-page">

      {/* HERO SECTION */}

      <section className="hol-commercial-hero">
        <div className="hol-commercial-hero-image" />
        <div className="hol-commercial-hero-overlay" />

        <div className="hol-commercial-container hol-commercial-hero-content">

          <div className="hol-commercial-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/practice-areas">Our Practices</a>
            <span>/</span>
            <strong>Commercial Law &amp; Contract Management</strong>
          </div>

          <div className="hol-commercial-hero-text">
            <Eyebrow>PRACTICE AREA 04</Eyebrow>

            <h1>
              Commercial Law &amp;
              <span>Contract Management</span>
            </h1>

            <p>
              Strategic legal support for commercial agreements,
              negotiation, drafting, review and business
              transactions. We help businesses structure clear
              and enforceable contracts, manage commercial risks
              and prevent future disputes.
            </p>

            <a
              href="/contact"
              className="hol-commercial-button"
            >
              Book a Consultation
              <ArrowRight size={19} />
            </a>
          </div>
        </div>

        <div className="hol-commercial-curve">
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

      {/* HIGHLIGHTS */}

      <section className="hol-commercial-highlights">
        <div className="hol-commercial-container hol-commercial-highlight-grid">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hol-commercial-highlight hol-commercial-reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 90}ms` }}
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

      {/* ABOUT PRACTICE */}

      <section className="hol-commercial-about">
        <div className="hol-commercial-container hol-commercial-about-grid">

          <div className="hol-commercial-about-image hol-commercial-reveal">
            <img
              src="/images/commercial-law/commercial-about.jpg"
              alt="Commercial legal consultation between business professionals"
              loading="lazy"
            />

            <span className="hol-commercial-image-frame" />
          </div>

          <div className="hol-commercial-about-content hol-commercial-reveal">
            <Eyebrow>ABOUT OUR PRACTICE</Eyebrow>

            <h2>
              Clear Legal Frameworks for
              <span>Business Relationships</span>
            </h2>

            <p>
              We advise businesses on a wide range of commercial
              and contractual matters, from structuring agreements
              to managing execution and compliance. Our focus is
              on creating clear, practical and commercially sound
              legal solutions that support long term business
              relationships.
            </p>

            <a
              href="/contact"
              className="hol-commercial-text-link"
            >
              Discuss Your Requirement
              <ArrowRight size={19} />
            </a>
          </div>

        </div>
      </section>

      {/* SERVICES */}

      <section className="hol-commercial-services">
        <div className="hol-commercial-container">

          <div className="hol-commercial-section-heading hol-commercial-reveal">
            <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

            <h2>
              Commercial Law <span>Services</span>
            </h2>

            <p>
              Practical legal support for business transactions
              and agreements.
            </p>
          </div>

          <div className="hol-commercial-service-grid">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="hol-commercial-service-card hol-commercial-reveal"
                  key={service.number}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="hol-commercial-service-icon">
                    <Icon size={45} strokeWidth={1.5} />
                  </div>

                  <div className="hol-commercial-service-content">
                    <span>{service.number}</span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="hol-commercial-card-line" />
                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHY HARI OM LEGAL */}

      <section className="hol-commercial-why">
        <div className="hol-commercial-container hol-commercial-why-grid">

          <div className="hol-commercial-why-content hol-commercial-reveal">
            <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

            <h2>
              Practical Guidance for Stronger
              <span>Business Relationships</span>
            </h2>

            <p>
              We provide practical, commercial and reliable legal
              support, helping businesses build, manage and
              protect their contractual relationships with
              clarity and confidence.
            </p>
          </div>

          <div className="hol-commercial-benefits hol-commercial-reveal">
            {benefits.map((benefit) => (
              <div
                className="hol-commercial-benefit"
                key={benefit}
              >
                <span>
                  <Check size={17} strokeWidth={3} />
                </span>

                <p>{benefit}</p>
              </div>
            ))}
          </div>

          <div className="hol-commercial-justice-image">
            <img
              src="/images/commercial-law/commercial-justice.jpg"
              alt="Lady Justice statue with commercial contract documents"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="hol-commercial-cta">
        <div className="hol-commercial-container hol-commercial-cta-inner">

          <div className="hol-commercial-cta-icon">
            <Scale size={57} strokeWidth={1.2} />
          </div>

          <div className="hol-commercial-cta-content">
            <h2>
              Need Support with a Commercial Agreement?
            </h2>

            <p>
              Connect with Hari Om Legal for expert advice on
              drafting, negotiating and managing your commercial
              contracts.
            </p>
          </div>

          <a
            href="/contact"
            className="hol-commercial-cta-button"
          >
            Book a Consultation
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
};

export default CommercialLaw;
