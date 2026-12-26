
import React, { useEffect } from "react";
import {
  ShieldCheck,
  Landmark,
  Users,
  Scale,
  UserRound,
  FileCheck,
  FileText,
  Gavel,
  MessageCircle,
  Check,
  ArrowRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./CriminalLaw.css";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Criminal",
    subtitle: "Defence",
  },
  {
    icon: Landmark,
    title: "Court",
    subtitle: "Representation",
  },
  {
    icon: Users,
    title: "Bail",
    subtitle: "Matters",
  },
  {
    icon: Scale,
    title: "Legal Rights",
    subtitle: "Protection",
  },
];

const services = [
  {
    number: "01",
    icon: UserRound,
    title: "Criminal Defence Representation",
    description:
      "Legal defence and representation in criminal cases before competent courts.",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Bail Applications",
    description:
      "Assistance in filing and arguing bail applications, including anticipatory bail.",
  },
  {
    number: "03",
    icon: FileText,
    title: "FIR and Criminal Complaints",
    description:
      "Legal guidance in matters related to FIRs, complaints and criminal proceedings.",
  },
  {
    number: "04",
    icon: Gavel,
    title: "Trial and Court Proceedings",
    description:
      "Representation at stages of trial, including evidence, arguments and orders.",
  },
  {
    number: "05",
    icon: Scale,
    title: "Criminal Appeals and Revisions",
    description:
      "Legal assistance in filing and arguing appeals and revision petitions.",
  },
  {
    number: "06",
    icon: MessageCircle,
    title: "Legal Consultation and Case Strategy",
    description:
      "Assessment of case details and a practical defence strategy tailored to your matter.",
  },
];

const benefits = [
  "Focused case assessment",
  "Careful legal preparation",
  "Clear communication and guidance",
  "Representation through proceedings",
];

const CriminalLaw = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".hol-criminal-reveal"
    );

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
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
    <main className="hol-criminal-page">

      {/* HERO SECTION */}

      <section className="hol-criminal-hero">
        <div className="hol-criminal-hero-image" />
        <div className="hol-criminal-hero-overlay" />

        <div className="hol-criminal-container hol-criminal-hero-content">

          <div className="hol-criminal-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/practice-areas">Our Practices</a>
            <span>/</span>
            <strong>Criminal Law &amp; Defence</strong>
          </div>

          <div className="hol-criminal-hero-text">
            <Eyebrow>PRACTICE AREA 05</Eyebrow>

            <h1>
              Criminal Law &amp;
              <span>Defence</span>
            </h1>

            <p>
              Legal representation and defence in criminal matters,
              including investigation, criminal proceedings and
              trial. We provide a focused defence strategy and
              work to protect your legal rights at every stage
              of the process.
            </p>

            <a
              href="/contact"
              className="hol-criminal-button"
            >
              Book a Consultation
              <ArrowRight size={19} />
            </a>
          </div>
        </div>

        <div className="hol-criminal-curve">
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

      <section className="hol-criminal-highlights">
        <div className="hol-criminal-container hol-criminal-highlight-grid">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hol-criminal-highlight hol-criminal-reveal"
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

      <section className="hol-criminal-about">
        <div className="hol-criminal-container hol-criminal-about-grid">

          <div className="hol-criminal-about-image hol-criminal-reveal">
            <img
              src="/images/criminal-law/criminal-about.jpg"
              alt="Lawyer reviewing criminal case documents"
              loading="lazy"
            />

            <span className="hol-criminal-image-frame" />
          </div>

          <div className="hol-criminal-about-content hol-criminal-reveal">
            <Eyebrow>ABOUT OUR PRACTICE</Eyebrow>

            <h2>
              Legal Guidance Through Challenging
              <span>Criminal Matters</span>
            </h2>

            <p>
              Criminal proceedings can be complex and demanding.
              We provide comprehensive legal assistance, from
              initial advice and investigation stage support to
              defence before the courts. Our approach is strategic,
              practical and focused on protecting the legal rights
              of our clients.
            </p>

            <a
              href="/contact"
              className="hol-criminal-text-link"
            >
              Discuss Your Requirement
              <ArrowRight size={19} />
            </a>
          </div>

        </div>
      </section>

      {/* SERVICES */}

      <section className="hol-criminal-services">
        <div className="hol-criminal-container">

          <div className="hol-criminal-section-heading hol-criminal-reveal">
            <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

            <h2>
              Criminal Law <span>Services</span>
            </h2>

            <p>
              Comprehensive legal support for a wide range of
              criminal matters.
            </p>
          </div>

          <div className="hol-criminal-service-grid">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="hol-criminal-service-card hol-criminal-reveal"
                  key={service.number}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="hol-criminal-service-icon">
                    <Icon size={45} strokeWidth={1.5} />
                  </div>

                  <div className="hol-criminal-service-content">
                    <span>{service.number}</span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="hol-criminal-card-line" />
                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHY HARI OM LEGAL */}

      <section className="hol-criminal-why">
        <div className="hol-criminal-container hol-criminal-why-grid">

          <div className="hol-criminal-why-content hol-criminal-reveal">
            <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

            <h2>
              Protecting Your Rights with Careful
              <span>Legal Representation</span>
            </h2>

            <p>
              We understand the seriousness of criminal proceedings
              and provide dedicated, well prepared and step by step
              legal support, with a focus on strong defence and
              protection of your rights.
            </p>
          </div>

          <div className="hol-criminal-benefits hol-criminal-reveal">
            {benefits.map((benefit) => (
              <div
                className="hol-criminal-benefit"
                key={benefit}
              >
                <span>
                  <Check size={17} strokeWidth={3} />
                </span>

                <p>{benefit}</p>
              </div>
            ))}
          </div>

          <div className="hol-criminal-justice-image">
            <img
              src="/images/criminal-law/criminal-justice.jpg"
              alt="Lady Justice statue and legal books"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="hol-criminal-cta">
        <div className="hol-criminal-container hol-criminal-cta-inner">

          <div className="hol-criminal-cta-icon">
            <Scale size={57} strokeWidth={1.2} />
          </div>

          <div className="hol-criminal-cta-content">
            <h2>Need Criminal Law Assistance?</h2>

            <p>
              Connect with Hari Om Legal for expert legal support
              and defence in your criminal matter.
            </p>
          </div>

          <a
            href="/contact"
            className="hol-criminal-cta-button"
          >
            Book a Consultation
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
};

export default CriminalLaw;
