
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  MessagesSquare,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

import "./OurTeam.css";

import team2 from "../../assets/about/team-library.png";

import founder from "../../assets/team/Founder.png";
import Chithra from "../../assets/team/Chithra.png";
import Sriram from "../../assets/team/Sriram.png";
import Sandeep from "../../assets/team/Sandeep.png";
import Prajual from "../../assets/team/Prajual.png";
import Vijay from "../../assets/team/Vijay.png";
import Shakir from "../../assets/team/Shakir.png";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const principles = [
  {
    icon: Scale,
    number: "01",
    title: "Integrity",
    description:
      "Ethical judgement and professional responsibility in every interaction.",
  },
  {
    icon: MessagesSquare,
    number: "02",
    title: "Clarity",
    description:
      "Straightforward communication so clients can make informed decisions.",
  },
  {
    icon: BookOpen,
    number: "03",
    title: "Preparation",
    description:
      "Careful research and considered attention to every matter.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Discretion",
    description:
      "Respect for privacy and responsible handling of client information.",
  },
];

const teamMembers = [
  {
    name: "Chithra Jeyan",
    role: "Associate",
    description:
      "Part of the Hari Om Legal team, supporting clients across the firm's legal practice areas.",
    image: Chithra,
  },
  {
    name: "Sriram S",
    role: "Associate",
    description:
      "Associate at Hari Om Legal, contributing to legal advisory and client representation.",
    image: Sriram,
  },
  {
    name: "Sandeep K S",
    role: "Associate",
    description:
      "Associate at Hari Om Legal, supporting the firm's legal matters and client requirements.",
    image: Sandeep,
  },
  {
    name: "Prajual S",
    role: "Associate",
    description:
      "Associate at Hari Om Legal, contributing to the firm's client focused legal practice.",
    image: Prajual,
  },
  {
    name: "S Vijay Kumar",
    role: "Associate",
    description:
      "Associate at Hari Om Legal, supporting legal matters and client representation.",
    image: Vijay,
  },
  {
    name: "Md. Shakir Hussain",
    role: "Associate",
    description:
      "Associate at Hari Om Legal, supporting clients and the firm's legal practice.",
    image: Shakir,
  },
];

function useTeamReveal() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const elements = page.querySelectorAll("[data-reveal]");

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => {
        element.classList.add("team-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("team-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return pageRef;
}

export default function OurTeam() {
  const pageRef = useTeamReveal();

  return (
    <main className="our-team-page" ref={pageRef}>

      {/* HERO */}

      <section
        className="team-hero"
        aria-labelledby="team-hero-title"
      >
        <div className="team-hero-image" aria-hidden="true" />
        <div className="team-hero-overlay" aria-hidden="true" />

        <div className="team-hero-content">
          <div data-reveal="up">
            <Eyebrow>HARI OM LEGAL · OUR PEOPLE</Eyebrow>
          </div>

          <h1 id="team-hero-title" data-reveal="up">
            Good counsel
            <br />
            begins with <em>good people.</em>
          </h1>

          <p className="team-hero-lead" data-reveal="up">
            A committed team bringing care, preparation and
            perspective to every client relationship.
          </p>

          <div className="team-hero-actions" data-reveal="up">
            <a href="#team-directory" className="team-primary-button">
              Meet the team
              <ArrowRight size={17} />
            </a>

            <span className="team-hero-caption">
              THOUGHTFUL COUNSEL. PERSONAL ATTENTION.
            </span>
          </div>
        </div>

        <div className="team-hero-side-note">
          <span>01</span>
          <i />
          THE PEOPLE BEHIND THE PRACTICE
        </div>
      </section>

      {/* PROFESSIONAL PRINCIPLES */}

      <section className="team-principles">
        <div className="team-principles-heading" data-reveal="up">
          <div className="team-principles-label">
            <Eyebrow>WHAT GUIDES US</Eyebrow>
          </div>

          <h2>
            Principles that shape <em>our practice.</em>
          </h2>
        </div>

        <div className="team-principles-grid">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="team-principle"
                key={item.title}
                data-reveal="up"
                style={{
                  "--team-delay": `${index * 100}ms`,
                }}
              >
                <div className="team-principle-icon">
                  <Icon size={26} strokeWidth={1.7} />
                </div>

                <div className="team-principle-number">
                  {item.number}
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT */}

      <section className="team-founder-section">
        <article className="team-founder-feature">

          <div
            className="team-founder-photo"
            data-reveal="left"
          >
            <img
              src={founder}
              alt="Prabhu N Savanur, Founder of Hari Om Legal"
              loading="lazy"
            />

            <span className="team-founder-photo-label">
              FOUNDING LEADERSHIP
            </span>
          </div>

          <div
            className="team-founder-content"
            data-reveal="right"
          >
            <span className="team-member-role">FOUNDER</span>

            <h2>Prabhu N Savanur</h2>

            <p className="team-founder-qualification">
              B.Com., LL.B.
            </p>

            <span className="team-founder-divider" />

            <p className="team-founder-description">
              Founder of Hari Om Legal, providing leadership
              and strategic direction to the firm.
            </p>

            <div className="team-founder-values">
              <Scale size={34} strokeWidth={1.5} />

              <div>
                <strong>Leadership</strong>
                <strong>Integrity</strong>
                <strong>Service</strong>
              </div>
            </div>
          </div>

        </article>
      </section>

      {/* TEAM MEMBERS */}

      <section
        className="team-directory"
        id="team-directory"
        aria-labelledby="team-directory-title"
      >
        <div className="team-directory-heading">
          <div data-reveal="up">
            <Eyebrow>THE PEOPLE</Eyebrow>

            <h2 id="team-directory-title">
              Meet <em>the team.</em>
            </h2>
          </div>

          <div className="team-directory-description" data-reveal="up">
            <span />

            <p>
              Different perspectives, one shared commitment to
              thoughtful legal service and meaningful client
              relationships.
            </p>
          </div>
        </div>

        <div className="team-members-grid">
          {teamMembers.map((member, index) => (
            <article
              className="team-member-card"
              key={member.name}
              data-reveal="up"
              style={{
                "--team-delay": `${index * 80}ms`,
              }}
            >
              <div className="team-member-image">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
              </div>

              <div className="team-member-copy">
                <h3>{member.name}</h3>

                <span className="team-member-role">
                  {member.role}
                </span>

                <span className="team-member-divider" />

                <p>{member.description}</p>
              </div>

              <span className="team-member-arrow" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* OUR COMMITMENT */}

      <section className="team-commitment">
        <div
          className="team-commitment-photo"
          data-reveal="left"
        >
          <img
            src={team2}
            alt="Legal research and reference books"
            loading="lazy"
          />
        </div>

        <div
          className="team-commitment-content"
          data-reveal="right"
        >
          <Eyebrow>OUR COMMITMENT</Eyebrow>

          <h2>
            Every matter deserves{" "}
            <em>careful attention.</em>
          </h2>

          <p>
            We approach every engagement with dedication,
            precision and a strong sense of responsibility,
            whether assisting an individual with a personal
            dispute or advising an organisation on a complex
            commercial matter.
          </p>

          <Link to="/about" className="team-text-link">
            Explore our approach
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="team-cta">
        <div className="team-cta-image" aria-hidden="true" />
        <div className="team-cta-overlay" aria-hidden="true" />

        <div className="team-cta-content" data-reveal="up">
          <Eyebrow>START A CONVERSATION</Eyebrow>

          <h2>
            A clearer way <em>forward.</em>
          </h2>

          <p>
            Tell us what you need help with. Our team is ready
            to listen and discuss the next steps.
          </p>

          <Link to="/contact" className="team-primary-button">
            Discuss your matter
            <ArrowRight size={17} />
          </Link>
        </div>

        <span className="team-cta-mark">H / O</span>
      </section>

    </main>
  );
}
