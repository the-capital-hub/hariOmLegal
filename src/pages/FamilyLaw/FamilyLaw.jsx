
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartHandshake,
  UsersRound,
  Coins,
  ShieldCheck,
  UserRound,
  Scale,
  Handshake,
  Target,
  MessageCircle,
  FileText,
  Landmark,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./FamilyLaw.css";

const services = [
  {
    number: "01",
    title: "Matrimonial Matters",
    description:
      "Guidance on divorce, judicial separation and related proceedings.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Child Custody",
    description:
      "Legal assistance concerning custody, guardianship and visitation.",
    icon: UsersRound,
  },
  {
    number: "03",
    title: "Maintenance and Alimony",
    description:
      "Assistance with spousal and child maintenance proceedings.",
    icon: Coins,
  },
  {
    number: "04",
    title: "Domestic Violence",
    description:
      "Legal guidance on remedies available under applicable laws.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Adoption and Guardianship",
    description:
      "Guidance on legal requirements and related procedures.",
    icon: UserRound,
  },
  {
    number: "06",
    title: "Family Disputes",
    description:
      "Support in resolving other personal and family related disputes.",
    icon: Scale,
  },
];

const highlights = [
  { title: "Confidential", subtitle: "Consultation", icon: ShieldCheck },
  { title: "Experienced", subtitle: "Legal Team", icon: UsersRound },
  { title: "Client Centric", subtitle: "Approach", icon: Scale },
  { title: "Result Oriented", subtitle: "Solutions", icon: Target },
];

const benefits = [
  "Sensitive and client focused legal assistance",
  "Guidance on matrimonial and family matters",
  "Clear communication throughout the process",
  "Commitment to confidentiality and trust",
];

function FamilyLaw() {
  useEffect(() => {
    const elements = document.querySelectorAll(".hol-family-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hol-family-visible");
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
    <div className="hol-family-page">
      {/* Breadcrumb */}
      

      {/* Hero */}
      <section className="hol-family-hero">
        <div className="hol-family-hero-content hol-family-reveal">
          <Eyebrow>PRACTICE AREA 01</Eyebrow>

          <h1>
            Family <span>Law</span>
          </h1>

          <p>
            Compassionate and practical legal guidance for matrimonial
            matters, child custody, maintenance and family disputes. We
            help you understand your rights and navigate sensitive family
            matters with confidence.
          </p>

          <Link
            to="/book-consultation"
            className="hol-family-primary-btn"
          >
            Book a Consultation
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hol-family-hero-image hol-family-reveal">
          <img
            src="/images/family-law/family-hero.jpg"
            alt="Family law and legal consultation"
          />
        </div>

        <div className="hol-family-hero-curve">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0 70 C360 5 900 5 1440 35 L1440 100 L0 100 Z" />
          </svg>
        </div>
      </section>

      {/* Highlights */}
      <section className="hol-family-highlights">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className="hol-family-highlight hol-family-reveal"
              key={item.title}
              style={{ "--reveal-delay": `${index * 100}ms` }}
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

      {/* About */}
      <section className="hol-family-about">
        <div className="hol-family-about-image hol-family-reveal">
          <img
            src="/images/family-law/family-about.jpg"
            alt="Legal support for family matters"
          />
          <span className="hol-family-image-corner hol-family-corner-one" />
          <span className="hol-family-image-corner hol-family-corner-two" />
        </div>

        <div className="hol-family-about-content hol-family-reveal">
          <Eyebrow>ABOUT OUR PRACTICE</Eyebrow>

          <h2>
            A Trusted Legal Partner for Your{" "}
            <span>Family Matters</span>
          </h2>

          <p>
            Family matters often involve important personal and legal
            considerations. Our practice provides guidance across
            matrimonial disputes, child custody, maintenance and other
            family related matters. We focus on understanding each
            situation, explaining the available legal options and helping
            clients make informed decisions.
          </p>

          <Link to="/contact" className="hol-family-text-link">
            Discuss Your Matter
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="hol-family-services">
        <div className="hol-family-section-heading hol-family-reveal">
          <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

          <h2>
            Our Practice <span>Services</span>
          </h2>

          <p>
            We provide legal assistance across a range of family and
            matrimonial matters.
          </p>
        </div>

        <div className="hol-family-service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                className="hol-family-service-card hol-family-reveal"
                key={service.number}
                style={{ "--reveal-delay": `${(index % 3) * 100}ms` }}
              >
                <div className="hol-family-service-icon">
                  <Icon size={34} strokeWidth={1.7} />
                </div>

                <div className="hol-family-service-content">
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="hol-family-card-line" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why Hari Om Legal */}
      <section className="hol-family-why">
        <div className="hol-family-why-content hol-family-reveal">
          <Eyebrow>WHY HARI OM LEGAL</Eyebrow>

          <h2>
            Legal Guidance Built on <span>Trust</span>
          </h2>

          <p>
            We understand that family disputes require careful attention,
            sensitivity and clear legal guidance. Our approach focuses
            on protecting client interests while exploring practical
            legal solutions.
          </p>
        </div>

        <div className="hol-family-benefits hol-family-reveal">
          {benefits.map((benefit) => (
            <div className="hol-family-benefit" key={benefit}>
              <span>
                <ShieldCheck size={19} />
              </span>
              <p>{benefit}</p>
            </div>
          ))}
        </div>

        <div className="hol-family-justice-image hol-family-reveal">
          <img
            src="/images/family-law/lady-justice.png"
            alt="Lady Justice statue"
          />
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="hol-family-cta">
        <div className="hol-family-cta-icon">
          <Scale size={55} strokeWidth={1.3} />
        </div>

        <div className="hol-family-cta-content">
          <h2>Need Legal Guidance for a Family Matter?</h2>
          <p>
            Connect with Hari Om Legal to discuss your concerns and
            understand the available legal options.
          </p>
        </div>

        <Link
          to="/book-consultation"
          className="hol-family-cta-btn"
        >
          Book a Consultation
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default FamilyLaw;
