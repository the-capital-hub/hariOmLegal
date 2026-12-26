
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Scale,
  Heart,
  Users,
  FileText,
  ShieldCheck,
  Handshake,
  Building2,
  BriefcaseBusiness,
  Workflow,
  Search,
  Landmark,
  Gavel,
  BadgeCheck,
  Copyright,
  Lightbulb,
  LockKeyhole,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import { practiceDetails } from "./PracticeDetails";
import "./PracticeDetails.css";

const iconMap = {
  heart: Heart,
  scale: Scale,
  users: Users,
  file: FileText,
  shield: ShieldCheck,
  handshake: Handshake,
  building: Building2,
  briefcase: BriefcaseBusiness,
  workflow: Workflow,
  search: Search,
  landmark: Landmark,
  gavel: Gavel,
  "badge-check": BadgeCheck,
  copyright: Copyright,
  lightbulb: Lightbulb,
  lock: LockKeyhole,
};

const highlights = [
  "Client Focused Guidance",
  "Clear Legal Advice",
  "Professional Approach",
  "Dedicated Support",
];

function PracticeDetails() {
  const location = useLocation();
  const slug = location.pathname.split("/").filter(Boolean).pop();
  const data = practiceDetails[slug];

  if (!data) {
    return (
      <section className="hol-detail-not-found">
        <h1>Practice Area Not Found</h1>
        <p>The requested practice area could not be found.</p>
        <Link to="/our-practices">Explore Our Practices</Link>
      </section>
    );
  }

  return (
    <div className="hol-detail-page">
      {/* Breadcrumb */}
      <div className="hol-detail-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/our-practices">Our Practices</Link>
        <span>/</span>
        <span>{data.title}</span>
      </div>

      {/* Hero */}
      <section className="hol-detail-hero">
        <div className="hol-detail-hero-content">
          <Eyebrow>PRACTICE AREA {data.number}</Eyebrow>

          <h1>
            {data.headingStart}
            <span>{data.headingEnd}</span>
          </h1>

          <p>{data.description}</p>

          <Link to="/book-consultation" className="hol-detail-primary-btn">
            Book a Consultation
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="hol-detail-hero-image">
          <img src={data.heroImage} alt={data.title} />
          <div className="hol-detail-image-label">
            <span>{data.number}</span>
            <p>{data.title}</p>
          </div>
        </div>

        <div className="hol-detail-hero-curve">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0,35 C360,100 900,0 1440,45 L1440,100 L0,100 Z" />
          </svg>
        </div>
      </section>

      {/* Highlights */}
      <section className="hol-detail-highlights">
        {highlights.map((item, index) => (
          <div className="hol-detail-highlight" key={item}>
            <span>0{index + 1}</span>
            <p>{item}</p>
          </div>
        ))}
      </section>

      {/* About */}
      <section className="hol-detail-about">
        <div className="hol-detail-about-image">
          <img src={data.aboutImage} alt={`${data.title} legal guidance`} />
          <div className="hol-detail-about-number">{data.number}</div>
        </div>

        <div className="hol-detail-about-content">
          <Eyebrow>ABOUT THIS PRACTICE</Eyebrow>
          <h2>{data.aboutTitle}</h2>
          <p>{data.aboutDescription}</p>

          <Link to="/contact" className="hol-detail-text-link">
            Speak With Our Team <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="hol-detail-services">
        <div className="hol-detail-section-heading">
          <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>
          <h2>How We Can <span>Assist You</span></h2>
          <p>{data.servicesIntro}</p>
        </div>

        <div className="hol-detail-service-grid">
          {data.services.map((service, index) => {
            const Icon = iconMap[service.icon] || Scale;

            return (
              <article className="hol-detail-service-card" key={service.title}>
                <div className="hol-detail-card-top">
                  <span>0{index + 1}</span>
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="hol-detail-card-line" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Why choose us */}
      <section className="hol-detail-why">
        <div className="hol-detail-why-content">
          <Eyebrow>WHY HARI OM LEGAL</Eyebrow>
          <h2>A Thoughtful Approach to <span>Legal Matters</span></h2>
          <p>{data.whyDescription}</p>
        </div>

        <div className="hol-detail-benefits">
          {data.benefits.map((benefit, index) => (
            <div className="hol-detail-benefit" key={benefit}>
              <span><ShieldCheck size={19} /></span>
              <p>{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hol-detail-cta">
        <div>
          <Eyebrow>LET US HELP YOU</Eyebrow>
          <h2>{data.ctaTitle}</h2>
          <p>{data.ctaDescription}</p>
        </div>

        <Link to="/book-consultation" className="hol-detail-cta-btn">
          Book a Consultation <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}

export default PracticeDetails;
