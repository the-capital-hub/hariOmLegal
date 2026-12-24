
import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Home,
  ChevronRight,
  Building2,
  Handshake,
  ShieldCheck,
  Users,
  FileText,
  FilePenLine,
  Scale,
  Lightbulb,
  BriefcaseBusiness,
  Search,
  House,
  FileCheck,
  Coins,
  BookOpen,
  MessagesSquare,
  HeartHandshake,
  Baby,
  Landmark,
  Gavel,
  Trophy,
  MapPin,
  Target,
  ChessKnight,
  ChartNoAxesCombined,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";

import {
  getPracticeAreaBySlug,
  getRelatedPracticeAreas,
  practiceHighlights,
} from "./PracticeAreasData";

import "./PracticeAreaDetails.css";

const iconMap = {
  Building2,
  Handshake,
  ShieldCheck,
  Users,
  FileText,
  FilePenLine,
  Scale,
  Lightbulb,
  BriefcaseBusiness,
  Search,
  House,
  FileCheck,
  Coins,
  BookOpen,
  MessagesSquare,
  HeartHandshake,
  Baby,
  Landmark,
  Gavel,
  Trophy,
  MapPin,
  Target,
  ChessKnight,
  ChartNoAxesCombined,
};

const PracticeIcon = ({ name, size = 30 }) => {
  const Icon = iconMap[name] || Scale;
  return <Icon size={size} strokeWidth={1.8} />;
};

const SectionEyebrow = ({ children }) => (
  <Eyebrow className="hol-pd-eyebrow">{children}</Eyebrow>
);

const PracticeAreaDetails = () => {
  const { slug } = useParams();
  const practice = getPracticeAreaBySlug(slug);

  const relatedAreas = practice
    ? getRelatedPracticeAreas(practice).slice(0, 4)
    : [];

  useEffect(() => {
    if (!practice) return;

    const elements = document.querySelectorAll(
      ".hol-pd-page [data-reveal]"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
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
  }, [slug, practice]);

  if (!practice) {
    return (
      <main className="hol-pd-page">
        <div className="hol-pd-not-found">
          <h2>Practice Area Not Found</h2>
          <p>
            The requested legal practice area could not be found.
          </p>
          <Link to="/our-practices">
            Explore All Practice Areas
          </Link>
        </div>
      </main>
    );
  }

  const titleParts = practice.title.split(" & ");

  return (
    <main className="hol-pd-page">

      {/* HERO */}

      <section className="hol-pd-hero">
        <div
          className="hol-pd-hero-image"
          style={{
            backgroundImage: `url("${practice.heroImage}")`,
          }}
        />

        <div className="hol-pd-hero-content">

          <div className="hol-pd-breadcrumb">
            <Link to="/" aria-label="Home">
              <Home size={13} />
            </Link>

            <ChevronRight size={13} />

            <Link to="/our-practices">
              Our Practices
            </Link>

            <ChevronRight size={13} />

            <span>{practice.title}</span>
          </div>

          <SectionEyebrow>Practice Area</SectionEyebrow>

          <h1>
            {titleParts.length > 1 ? (
              <>
                <span>{titleParts[0]} &</span>
                <span className="hol-pd-title-accent">
                  {titleParts.slice(1).join(" & ")}
                </span>
              </>
            ) : (
              <span>{practice.title}</span>
            )}
          </h1>

          <p>{practice.heroSubtitle}</p>

        </div>
      </section>

      {/* OVERVIEW */}

      <section className="hol-pd-about">
        <div className="hol-pd-container">
          <div className="hol-pd-about-grid">

            <div
              className="hol-pd-about-image-wrap"
              data-reveal
            >
              <img
                src={practice.aboutImage}
                alt={`${practice.title} legal services`}
                className="hol-pd-about-image"
              />
            </div>

            <div
              className="hol-pd-about-content"
              data-reveal
            >
              <SectionEyebrow>Overview</SectionEyebrow>

              <h2>{practice.aboutTitle}</h2>

              {practice.aboutDescription?.map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                )
              )}

              <div className="hol-pd-about-points">
                {(
                  practice.practiceHighlights || [
                    {
                      icon: "Building2",
                      title: "Legal Advisory",
                    },
                    {
                      icon: "Handshake",
                      title: "Strategic Support",
                    },
                    {
                      icon: "ShieldCheck",
                      title: "Legal Protection",
                    },
                    {
                      icon: "Users",
                      title: "Risk Management",
                    },
                  ]
                )
                  .slice(0, 4)
                  .map((item, index) => (
                    <div
                      className="hol-pd-about-point"
                      key={index}
                    >
                      <PracticeIcon
                        name={item.icon}
                        size={34}
                      />
                      <span>{item.title}</span>
                    </div>
                  ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEGAL SERVICES */}

      <section className="hol-pd-services">
        <div className="hol-pd-container">

          <div
            className="hol-pd-section-heading"
            data-reveal
          >
            <SectionEyebrow>Our Services</SectionEyebrow>

            <h2>
              Our Legal <span>Services</span>
            </h2>

            <p>
              End to end legal support for your requirements
              and business needs.
            </p>
          </div>

          <div className="hol-pd-services-grid">
            {practice.services?.slice(0, 6).map(
              (service, index) => (
                <article
                  className="hol-pd-service-card"
                  key={index}
                  data-reveal
                  style={{
                    "--reveal-delay": `${index * 65}ms`,
                  }}
                >
                  <div className="hol-pd-service-icon">
                    <PracticeIcon
                      name={service.icon}
                      size={38}
                    />
                  </div>

                  <div className="hol-pd-service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              )
            )}
          </div>

        </div>
      </section>

      {/* CHALLENGES AND APPROACH */}

      <section className="hol-pd-issue-approach">

        <div className="hol-pd-challenges">
          <div className="hol-pd-section-heading">
            <SectionEyebrow>Legal Challenges</SectionEyebrow>

            <h2>
              Key Legal Challenges <span>We Address</span>
            </h2>
          </div>

          <div className="hol-pd-challenges-grid">
            {practice.challenges?.slice(0, 5).map(
              (challenge, index) => (
                <div
                  className="hol-pd-challenge-card"
                  key={index}
                  data-reveal
                >
                  <span className="hol-pd-check">
                    <Check size={14} />
                  </span>

                  <p>{challenge}</p>
                </div>
              )
            )}
          </div>
        </div>

        <div
          className="hol-pd-approach"
          style={{
            "--approach-image": `url("${practice.approachImage || "/images/practice/legal-approach.jpg"}")`,
          }}
        >
          <div className="hol-pd-section-heading">
            <SectionEyebrow>Our Approach</SectionEyebrow>

            <h2>
              Our <span>Approach</span>
            </h2>
          </div>

          <div className="hol-pd-approach-grid">
            {practice.approach?.slice(0, 3).map(
              (step, index) => (
                <article
                  className="hol-pd-approach-card"
                  key={index}
                  data-reveal
                >
                  <div className="hol-pd-approach-icon">
                    <PracticeIcon
                      name={
                        step.icon ||
                        ["Target", "ChessKnight", "ChartNoAxesCombined"][index]
                      }
                      size={32}
                    />
                  </div>

                  <div className="hol-pd-approach-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              )
            )}
          </div>
        </div>

      </section>

      {/* WHY CHOOSE HARI OM LEGAL */}

      <section className="hol-pd-highlights">
        <div className="hol-pd-container">

          <div className="hol-pd-highlights-grid">

            <div className="hol-pd-highlight-intro">
              <h2>
                Why Choose
                <span>Hari Om Legal?</span>
              </h2>
            </div>

            {practiceHighlights.slice(0, 4).map(
              (item, index) => (
                <div
                  className="hol-pd-highlight-card"
                  key={index}
                  data-reveal
                >
                  <PracticeIcon
                    name={item.icon}
                    size={34}
                  />
                  <h3>{item.title}</h3>
                </div>
              )
            )}

          </div>
        </div>
      </section>

      {/* RELATED PRACTICE AREAS */}

      <section className="hol-pd-related">
        <div className="hol-pd-container">

          <div className="hol-pd-related-heading">
            <div>
              <SectionEyebrow>Explore More</SectionEyebrow>

              <h2>
                Related Practice Areas
              </h2>
            </div>

            <Link
              to="/our-practices"
              className="hol-pd-explore-link"
            >
              Explore All Practice Areas
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hol-pd-related-grid">
            {relatedAreas.map((area) => (
              <Link
                to={`/practice-areas/${area.slug}`}
                className="hol-pd-related-card"
                key={area.slug}
                style={{
                  backgroundImage: `url("${area.cardImage || area.heroImage}")`,
                }}
              >
                <span className="hol-pd-related-title">
                  {area.cardTitle || area.title}
                </span>

                <span className="hol-pd-related-arrow">
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* CONSULTATION CTA */}

      <section className="hol-pd-cta">
        <div className="hol-pd-cta-content">

          <div className="hol-pd-cta-icon">
            <Scale size={58} strokeWidth={1.4} />
          </div>

          <h2>
            {practice.closingTitle ||
              "Need Legal Advice?"}
          </h2>

          <p>
            {practice.closingDescription ||
              "Book a consultation with our legal experts and get dependable guidance for your legal matters."}
          </p>

          <Link
            to="/book-a-consultation"
            className="hol-pd-primary-btn"
          >
            <span>Book a Consultation</span>
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default PracticeAreaDetails;
