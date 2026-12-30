
import React, { useEffect, useRef } from "react";
import {
  Trophy,
  Users,
  Handshake,
  Award,
  ArrowUpRight,
  Scale,
  CalendarDays,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Achievements.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const stats = [
  { value: "25+", label: "Events & Programs", icon: Trophy },
  { value: "3,500+", label: "Professionals Engaged", icon: Users },
  { value: "12+", label: "Institutional Collaborations", icon: Handshake },
  { value: "8+", label: "Practice Areas Covered", icon: Award },
];

const achievements = [
  {
    image: "/images/achievement-recognition.png",
    title: "Industry Recognitions",
    description:
      "Acknowledgement of our contributions to legal advisory, client service and professional practice.",
  },
  {
    image: "/images/achievement-medal.png",
    title: "Events & Thought Leadership",
    description:
      "Legal seminars, workshops and knowledge sessions for professionals, businesses and institutions.",
  },
  {
    image: "/images/achievement-building.png",
    title: "Client & Practice Milestones",
    description:
      "Continued growth in client relationships and legal matters across diverse practice areas.",
  },
];

const certificates = [
  {
    image: "/images/achievement-certificate-1.png",
    title: "Certificate of Appreciation",
  },
  {
    image: "/images/achievement-certificate-2.png",
    title: "Recognition Award",
  },
  {
    image: "/images/achievement-certificate-3.png",
    title: "Certificate of Excellence",
  },
  {
    image: "/images/achievement-certificate-4.png",
    title: "Event Partner Appreciation",
  },
];

export default function Achievements() {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = root.querySelectorAll("[data-achievement-reveal]");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("achievement-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("achievement-visible");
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
    <main className="hol-achievements" ref={pageRef}>

      {/* HERO */}

      <section className="hol-ach-hero">
        <div className="hol-ach-hero-image" />
        <div className="hol-ach-hero-overlay" />

        <div className="hol-ach-hero-content">
          <div data-achievement-reveal="up">
            <Eyebrow>OUR ACHIEVEMENTS</Eyebrow>
          </div>

          <h1 data-achievement-reveal="up">
            A Record of Trust,
            <br />
            Impact & <em>Recognition.</em>
          </h1>

          <p data-achievement-reveal="up">
            Milestones that reflect our commitment to clients,
            legal excellence and professional integrity.
          </p>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="hol-ach-stats-section">
        <div className="hol-ach-stats">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="hol-ach-stat"
                key={item.label}
                data-achievement-reveal="up"
                style={{ "--ach-delay": `${index * 100}ms` }}
              >
                <div className="hol-ach-stat-icon">
                  <Icon size={38} strokeWidth={1.6} />
                </div>

                <div className="hol-ach-stat-content">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KEY ACHIEVEMENTS */}

      <section className="hol-ach-key-section">
        <div className="hol-ach-section-heading" data-achievement-reveal="up">
          <Eyebrow>KEY ACHIEVEMENTS</Eyebrow>

          <h2>
            Milestones in <em>Our Journey.</em>
          </h2>
        </div>

        <div className="hol-ach-card-grid">
          {achievements.map((item, index) => (
            <article
              className="hol-ach-card"
              key={item.title}
              data-achievement-reveal="up"
              style={{ "--ach-delay": `${index * 120}ms` }}
            >
              <div className="hol-ach-card-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="hol-ach-card-content">
                <h3>{item.title}</h3>
                <span className="hol-ach-card-divider" />
                <p>{item.description}</p>
              </div>

              <span className="hol-ach-card-corner" />
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}

      <section className="hol-ach-certification">
        <div className="hol-ach-certification-inner">

          <div
            className="hol-ach-certification-heading"
            data-achievement-reveal="left"
          >
            <Eyebrow>CERTIFICATIONS & HONOURS</Eyebrow>

            <h2>
              A Testament to
              <br />
              Our <em>Commitment.</em>
            </h2>

            <p>
              Professional recognition and credentials
              that reflect our commitment to legal practice.
            </p>
          </div>

          <div className="hol-ach-certificate-grid">
            {certificates.map((item, index) => (
              <div
                className="hol-ach-certificate"
                key={item.title}
                data-achievement-reveal="up"
                style={{ "--ach-delay": `${index * 100}ms` }}
              >
                <div className="hol-ach-certificate-frame">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <span>{item.title}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TRADEMARK CREDENTIAL */}

      <section className="hol-ach-trademark">
        <div className="hol-ach-trademark-inner">
          <div className="hol-ach-trademark-icon">
            <Scale size={37} strokeWidth={1.4} />
          </div>

          <div className="hol-ach-trademark-copy">
            <span>VERIFIED PROFESSIONAL CREDENTIAL</span>
            <h2>Hari Om Legal Trademark Registration</h2>
            <p>
              Registration No. 6199060
              <span>Class 45</span>
              <span>27 November 2023</span>
            </p>
          </div>

          <div className="hol-ach-trademark-action">
  <a
    href="/images/trademark-certificate.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    View Certificate <ArrowUpRight size={17} />
  </a>
</div>
        </div>
      </section>

      {/* CLOSING BANNER */}

      <section className="hol-ach-closing">
        <div className="hol-ach-closing-image" />
        <div className="hol-ach-closing-overlay" />

        <div className="hol-ach-closing-content">
          <div
            className="hol-ach-closing-symbol"
            data-achievement-reveal="left"
          >
            <Scale size={62} strokeWidth={1.25} />
          </div>

          <div
            className="hol-ach-closing-title"
            data-achievement-reveal="up"
          >
            <h2>
              Continuing to Create
              <br />
              Meaningful Impact.
            </h2>
          </div>

          <div
            className="hol-ach-closing-description"
            data-achievement-reveal="right"
          >
            <p>
              We remain committed to professional excellence,
              thought leadership and contributing to a stronger
              and more informed legal ecosystem.
            </p>

            <Link to="/contact">
              Connect With Us <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
