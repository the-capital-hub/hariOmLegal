
import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";

import {
  ArrowRight,
  ChevronRight,
  Award,
  Users,
  Scale,
  ShieldCheck,
  House,
  FileText,
  Coins,
  Gavel,
  Search,
  Target,
  Landmark,
  BookOpen,
  BriefcaseBusiness,
  MessageCircle,
} from "lucide-react";

import practicesData from "../../data/practicesData";
import "./PracticeDetails.css";

/* ========================================
   ICON CONFIGURATION
======================================== */

const iconMap = {
  award: Award,
  users: Users,
  scale: Scale,
  shield: ShieldCheck,
  house: House,
  file: FileText,
  coins: Coins,
  gavel: Gavel,
  search: Search,
  target: Target,
  landmark: Landmark,
  book: BookOpen,
  briefcase: BriefcaseBusiness,
  message: MessageCircle,
};

/* ========================================
   REUSABLE ICON COMPONENT
======================================== */

function PracticeIcon({ name, size = 27, className = "" }) {
  const Icon = iconMap[name] || Scale;

  return (
    <Icon
      size={size}
      strokeWidth={1.7}
      className={className}
      aria-hidden="true"
    />
  );
}

/* ========================================
   REUSABLE SECTION HEADING
======================================== */

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="practice-section-heading">
      <span className="practice-eyebrow">{eyebrow}</span>

      <h2>{title}</h2>

      <span className="practice-line" aria-hidden="true" />
    </div>
  );
}

/* ========================================
   REUSABLE HIGHLIGHT CARD
======================================== */

function HighlightCard({ item }) {
  return (
    <div className="practice-highlight">
      <div className="practice-highlight-icon">
        <PracticeIcon name={item.icon} size={33} />
      </div>

      <div>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
      </div>
    </div>
  );
}

/* ========================================
   REUSABLE SERVICE CARD
======================================== */

function ServiceCard({ service }) {
  return (
    <article className="practice-service-card">
      <div className="practice-service-icon">
        <PracticeIcon name={service.icon} size={29} />
      </div>

      <div className="practice-service-content">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>

      <ChevronRight
        size={20}
        className="practice-card-arrow"
        aria-hidden="true"
      />
    </article>
  );
}

/* ========================================
   REUSABLE APPROACH CARD
======================================== */

function ApproachCard({ item, index }) {
  return (
    <article className="practice-approach-item">
      <div className="practice-approach-icon">
        <PracticeIcon name={item.icon} size={26} />
      </div>

      <h3 >{item.title}</h3>

      <p>{item.subtitle}</p>
    </article>
  );
}

/* ========================================
   MAIN PRACTICE DETAILS PAGE
======================================== */

export default function PracticeDetails() {
  const { slug } = useParams();

  const practice = practicesData?.[slug];

  if (!practice) {
    return <Navigate to="/practice-areas" replace />;
  }

  /* Support both existing data property names */

  const highlights =
    practice.highlights || practice.commonHighlights || [];

  const services = practice.services || [];
  const approach = practice.approach || [];

  const heroImage = practice.heroImage;
  const overviewImage = practice.overviewImage;

  return (
    <main className="practice-detail-page">

      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section
        className="practice-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(25, 22, 20, 0.96) 0%,
              rgba(25, 22, 20, 0.82) 48%,
              rgba(25, 22, 20, 0.30) 100%
            ),
            url("${heroImage}")
          `,
        }}
        aria-labelledby="practice-hero-title"
      >
        <div className="practice-container">

          <nav
            className="practice-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>

            <ChevronRight size={14} aria-hidden="true" />

            <Link to="/practice-areas">Our Practices</Link>

            <ChevronRight size={14} aria-hidden="true" />

            <span aria-current="page">{practice.title}</span>
          </nav>

          <div className="practice-hero-copy">

            <span className="practice-eyebrow">
              {practice.category}
            </span>

            <h1 id="practice-hero-title" style={{color:"#a92119"}}>
              {practice.title}
            </h1>

            <span
              className="practice-line"
              aria-hidden="true"
            />

            <p>{practice.shortDescription}</p>

            <div className="practice-hero-actions">
              <Link
                to="/contact"
                className="practice-button"
                aria-label={`Discuss your ${practice.title} matter with our team`}
              >
                Discuss Your Case

                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          EXPERIENCE HIGHLIGHTS
      ======================================== */}

      {highlights.length > 0 && (
        <section
          className="practice-highlights"
          aria-label="Practice highlights"
        >
          <div className="practice-container practice-highlight-grid">

            {highlights.map((item, index) => (
              <HighlightCard
                key={item.id || `${item.title}-${index}`}
                item={item}
              />
            ))}

          </div>
        </section>
      )}

      {/* ========================================
          OVERVIEW SECTION
      ======================================== */}

      <section
        className="practice-overview"
        aria-labelledby="practice-overview-title"
      >
        <div className="practice-container practice-overview-grid">

          <div className="practice-overview-image">

            {overviewImage && (
              <img
                src={overviewImage}
                alt={`${practice.title} legal services`}
                loading="lazy"
                decoding="async"
              />
            )}

            <span
              className="practice-image-frame"
              aria-hidden="true"
            />

          </div>

          <div className="practice-overview-content">

            <span className="practice-eyebrow">
              OUR LEGAL EXPERTISE
            </span>

            <h2 id="practice-overview-title">
              {practice.overviewTitle}
            </h2>

            <span
              className="practice-line"
              aria-hidden="true"
            />

            <p>{practice.overview}</p>

            <div className="practice-overview-points">

              <div>
                <Scale size={22} aria-hidden="true" />
                <span>Strategic Legal Guidance</span>
              </div>

              <div>
                <ShieldCheck size={22} aria-hidden="true" />
                <span>Professional Representation</span>
              </div>

              <div>
                <Landmark size={22} aria-hidden="true" />
                <span>Comprehensive Legal Support</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          LEGAL SERVICES SECTION
      ======================================== */}

      {services.length > 0 && (
        <section
          className="practice-services"
          aria-labelledby="practice-services-title"
        >
          <div className="practice-container">

            <div className="practice-section-heading">
              <span className="practice-eyebrow">
                WHAT WE HANDLE
              </span>

              <h2 id="practice-services-title">
                Our {practice.title} Services
              </h2>

              <span
                className="practice-line"
                aria-hidden="true"
              />
            </div>

            <div className="practice-service-grid">

              {services.map((service, index) => (
                <ServiceCard
                  key={service.id || `${service.title}-${index}`}
                  service={service}
                />
              ))}

            </div>
          </div>
        </section>
      )}

      {/* ========================================
          OUR APPROACH SECTION
      ======================================== */}

      {approach.length > 0 && (
        <section
          className="practice-approach"
          aria-labelledby="practice-approach-title"
        >
          <div className="practice-container">

            <div className="practice-section-heading">
              <span className="practice-eyebrow">
                OUR PROCESS
              </span>

              <h2 id="practice-approach-title">
                Our Approach
              </h2>

              <span
                className="practice-line"
                aria-hidden="true"
              />
            </div>

            <div className="practice-approach-grid">

              {approach.map((item, index) => (
                <ApproachCard
                  key={item.id || `${item.title}-${index}`}
                  item={item}
                  index={index}
                />
              ))}

            </div>

          </div>
        </section>
      )}

      {/* ========================================
          FINAL CALL TO ACTION
      ======================================== */}

      <section
        className="practice-final-cta"
        aria-labelledby="practice-cta-title"
      >
        <div className="practice-container practice-cta-inner">

          <div className="practice-cta-content">

            <span
              className="practice-cta-accent"
              aria-hidden="true"
            />

            <div>
              <h2 id="practice-cta-title" style={{color:"#cf3329"}}>
                {practice.ctaTitle}
              </h2>

              <p>{practice.ctaDescription}</p>
            </div>

          </div>

          <Link
            to="/contact"
            className="practice-button"
          >
            Book a Consultation

            <ArrowRight size={18} aria-hidden="true" />
          </Link>

        </div>
      </section>

    </main>
  );
}
