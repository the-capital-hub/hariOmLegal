
import React, { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Scale,
  Landmark,
  ShieldCheck,
  FileText,
  Building2,
  Users,
  Gavel,
  BriefcaseBusiness,
  Handshake,
  Search,
  House,
  FileCheck,
  Coins,
  BookOpen,
  MessagesSquare,
  HeartHandshake,
  Baby,
  Trophy,
  MapPin,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";

import {
  getPracticeAreaBySlug,
  getRelatedPracticeAreas,
  practiceHighlights,
  defaultPracticeApproach,
} from "./PracticeAreasData";

import "./PracticeAreaDetails.css";

/* ICON COLLECTION */

const iconCollection = {
  Scale,
  Landmark,
  ShieldCheck,
  FileText,
  Building2,
  Users,
  Gavel,
  BriefcaseBusiness,
  Handshake,
  Search,
  House,
  FileCheck,
  Coins,
  BookOpen,
  MessagesSquare,
  HeartHandshake,
  Baby,
  Trophy,
  MapPin,
};

/* ICON COMPONENT */

const PracticeIcon = ({ name, size = 28, className = "" }) => {
  const Icon = iconCollection[name] || Scale;

  return (
    <Icon
      size={size}
      className={className}
      strokeWidth={1.7}
      aria-hidden="true"
    />
  );
};

/* SCROLL REVEAL */

const usePracticeReveal = (slug) => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;

    if (!root) return;

    const elements = root.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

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

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [slug]);

  return pageRef;
};

/* MAIN COMPONENT */

const PracticeAreaDetails = () => {
  const { slug } = useParams();

  const pageRef = usePracticeReveal(slug);

  const practice = getPracticeAreaBySlug(slug);

  /* INVALID PAGE */

  if (!practice) {
    return (
      <main className="hol-practice-detail-not-found">
        <div>
          <Scale size={45} />
          <h1>Practice Area Not Found</h1>
          <p>
            The requested legal practice area could not be found.
          </p>
          <Link to="/our-practices">
            Explore Our Practices
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  const relatedAreas = getRelatedPracticeAreas(practice);

  const approach =
    practice.approach?.length > 0
      ? practice.approach
      : defaultPracticeApproach;

  return (
    <main
      className="hol-practice-detail-page"
      ref={pageRef}
    >
      {/* HERO SECTION */}

      <section className="hol-pd-hero">
        <div
          className="hol-pd-hero-image"
          style={{
            backgroundImage: `url("${practice.heroImage}")`,
          }}
        />

        <div className="hol-pd-hero-overlay" />

        <div className="hol-pd-container hol-pd-hero-content">
          <nav
            className="hol-pd-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/our-practices">Our Practices</Link>
            <span>/</span>
            <span>{practice.title}</span>
          </nav>

          <div data-reveal="up">
            <Eyebrow>OUR PRACTICE AREAS</Eyebrow>
          </div>

          <h1 data-reveal="up">
            {practice.title}
          </h1>

          <p data-reveal="up">
            {practice.heroSubtitle}
          </p>

          <Link
            to="/book-a-consultation"
            className="hol-pd-primary-button"
          >
            Book a Consultation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="hol-pd-about hol-pd-section">
        <div className="hol-pd-container hol-pd-about-grid">

          <div
            className="hol-pd-about-image-wrap"
            data-reveal="left"
          >
            <img
              src={practice.aboutImage}
              alt={`${practice.title} legal services`}
              className="hol-pd-about-image"
              loading="lazy"
            />

            <div className="hol-pd-about-image-caption">
              <Scale size={22} />
              <span>Hari Om Legal</span>
            </div>
          </div>

          <div
            className="hol-pd-about-content"
            data-reveal="right"
          >
            <Eyebrow>LEGAL EXPERTISE</Eyebrow>

            <h2>
              {practice.aboutTitle}
            </h2>

            {practice.aboutDescription?.map(
              (paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              )
            )}

            <div className="hol-pd-about-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Client Focused Approach</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Strategic Legal Guidance</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Professional Representation</span>
              </div>
            </div>

            <Link
              to="/book-a-consultation"
              className="hol-pd-text-link"
            >
              Discuss Your Legal Matter
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* LEGAL SERVICES */}

      <section className="hol-pd-services hol-pd-section">
        <div className="hol-pd-container">

          <div
            className="hol-pd-section-heading"
            data-reveal="up"
          >
            <Eyebrow>WHAT WE OFFER</Eyebrow>

            <h2>
              Our Legal <span>Services</span>
            </h2>

            <p>
              Comprehensive legal assistance designed around
              your specific requirements and objectives.
            </p>
          </div>

          <div className="hol-pd-services-grid">
            {practice.services?.map((service, index) => (
              <article
                className="hol-pd-service-card"
                key={service.title}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${(index % 4) * 90}ms`,
                }}
              >
                <div className="hol-pd-service-icon">
                  <PracticeIcon name={service.icon} />
                </div>

                <span className="hol-pd-service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="hol-pd-service-bottom">
                  <span>Legal Assistance</span>
                  <ArrowUpRight size={19} />
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* LEGAL CHALLENGES */}

      <section className="hol-pd-challenges hol-pd-section">
        <div className="hol-pd-container hol-pd-challenges-grid">

          <div
            className="hol-pd-challenges-heading"
            data-reveal="left"
          >
            <Eyebrow>UNDERSTANDING YOUR NEEDS</Eyebrow>

            <h2>
              Key Legal <span>Challenges</span>
              <br />
              We Address
            </h2>

            <p>
              Every legal matter presents different challenges.
              We carefully assess the circumstances to identify
              the appropriate legal options.
            </p>
          </div>

          <div className="hol-pd-challenge-list">
            {practice.challenges?.map((challenge, index) => (
              <div
                className="hol-pd-challenge-item"
                key={index}
                data-reveal="right"
                style={{
                  "--reveal-delay": `${index * 70}ms`,
                }}
              >
                <span className="hol-pd-challenge-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{challenge}</p>

                <CheckCircle2 size={19} />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* OUR APPROACH */}

      <section className="hol-pd-approach hol-pd-section">
        <div className="hol-pd-container">

          <div
            className="hol-pd-section-heading"
            data-reveal="up"
          >
            <Eyebrow>HOW WE WORK</Eyebrow>

            <h2>
              Our Legal <span>Approach</span>
            </h2>

            <p>
              A structured approach focused on understanding,
              strategy and effective legal support.
            </p>
          </div>

          <div className="hol-pd-approach-grid">
            {approach.map((step, index) => (
              <article
                className="hol-pd-approach-card"
                key={step.title}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${index * 110}ms`,
                }}
              >
                <span className="hol-pd-approach-number">
                  {step.number ||
                    String(index + 1).padStart(2, "0")}
                </span>

                <div className="hol-pd-approach-line" />

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="hol-pd-highlights">
        <div className="hol-pd-container">

          <div className="hol-pd-highlights-heading">
            <h2>
              Why Choose <span>Hari Om Legal?</span>
            </h2>
          </div>

          <div className="hol-pd-highlights-grid">
            {practiceHighlights.map((item, index) => (
              <div
                className="hol-pd-highlight-item"
                key={item.title}
                data-reveal="up"
                style={{
                  "--reveal-delay": `${index * 100}ms`,
                }}
              >
                <div className="hol-pd-highlight-icon">
                  <PracticeIcon name={item.icon} size={29} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* RELATED PRACTICE AREAS */}

      {relatedAreas.length > 0 && (
        <section className="hol-pd-related hol-pd-section">
          <div className="hol-pd-container">

            <div
              className="hol-pd-section-heading"
              data-reveal="up"
            >
              <Eyebrow>EXPLORE MORE</Eyebrow>

              <h2>
                Related <span>Practice Areas</span>
              </h2>

              <p>
                Explore other areas where our legal team
                provides professional assistance.
              </p>
            </div>

            <div className="hol-pd-related-grid">
              {relatedAreas.map((area, index) => (
                <Link
                  to={`/practice-areas/${area.slug}`}
                  className="hol-pd-related-card"
                  key={area.id}
                  data-reveal="up"
                  style={{
                    "--reveal-delay": `${index * 100}ms`,
                  }}
                >
                  <span>{area.number}</span>

                  <h3>{area.title}</h3>

                  <p>{area.cardDescription}</p>

                  <div className="hol-pd-related-arrow">
                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* CONSULTATION CTA */}

      <section className="hol-pd-cta">
        <div className="hol-pd-cta-image" />
        <div className="hol-pd-cta-overlay" />

        <div className="hol-pd-container hol-pd-cta-content">

          <div
            className="hol-pd-cta-icon"
            data-reveal="left"
          >
            <Scale size={48} />
          </div>

          <div
            className="hol-pd-cta-text"
            data-reveal="up"
          >
            <Eyebrow>LET US HELP YOU</Eyebrow>

            <h2>{practice.closingTitle}</h2>

            <p>{practice.closingDescription}</p>
          </div>

          <Link
            to="/book-a-consultation"
            className="hol-pd-cta-button"
          >
            Book a Consultation
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default PracticeAreaDetails;
