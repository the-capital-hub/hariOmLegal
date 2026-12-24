
import React from "react";
import {
  Users,
  Scale,
  Building2,
  Handshake,
  Gavel,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./PracticeAreas.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const practiceAreas = [
  {
    id: 1,
    title: "Family Law",
    description:
      "Legal guidance on marriage, divorce, child custody and family matters.",
    image: "/images/family-law.jpg",
    icon: Users,
    link: "/services/family-law",
  },
  {
    id: 2,
    title: "Civil Litigation",
    description:
      "Representation in civil disputes, recovery, property and contractual matters.",
    image: "/images/civil-litigation.jpg",
    icon: Scale,
    link: "/services/civil-litigation",
  },
  {
    id: 3,
    title: "Corporate Law",
    description:
      "End to end legal support for businesses, compliance, governance and transactions.",
    image: "/images/corporate-law.jpg",
    icon: Building2,
    link: "/services/corporate-law",
  },
  {
    id: 4,
    title: "Commercial Law",
    description:
      "Legal solutions for commercial contracts, trade, agreements and business disputes.",
    image: "/images/commercial-law.jpg",
    icon: Handshake,
    link: "/services/commercial-law",
  },
  {
    id: 5,
    title: "Criminal Law",
    description:
      "Defence, advisory and representation in criminal cases at all levels.",
    image: "/images/criminal-law.jpg",
    icon: Gavel,
    link: "/services/criminal-law",
  },
  {
    id: 6,
    title: "Intellectual Property Rights",
    description:
      "Protection and enforcement of trademarks, copyrights, patents and other IP rights.",
    image: "/images/intellectual-property.jpg",
    icon: ShieldCheck,
    link: "/services/intellectual-property",
  },
];

const PracticeAreas = () => {
  return (
    <section className="hol-practice-section">
      <div className="hol-practice-container">

        {/* HEADER */}

        <div className="hol-practice-header">

          <Eyebrow text="OUR LEGAL EXPERTISE" />

          <h2 className="hol-practice-title">
            Our <span>Practice Areas</span>
          </h2>

          <div className="hol-practice-underline"></div>

          <p className="hol-practice-subtitle">
            A comprehensive range of legal services tailored to meet
            the diverse needs of our clients.
          </p>

        </div>

        {/* PRACTICE CARDS */}

        <div className="hol-practice-grid">

          {practiceAreas.map((practice) => {
            const Icon = practice.icon;

            return (
              <article
                className="hol-practice-card"
                key={practice.id}
              >
                <Link
                  to={practice.link}
                  className="hol-practice-card-link"
                  aria-label={`Explore ${practice.title}`}
                >

                  {/* IMAGE */}

                  <div className="hol-practice-image">
                    <img
                      src={practice.image}
                      alt={practice.title}
                      loading="lazy"
                    />
                  </div>

                  {/* CONTENT */}

                  <div className="hol-practice-info">

                    <div className="hol-practice-icon">
                      <Icon />
                    </div>

                    <div className="hol-practice-divider"></div>

                    <div className="hol-practice-text">
                      <h3>{practice.title}</h3>
                      <p>{practice.description}</p>
                    </div>

                    <div className="hol-practice-arrow">
                      <ArrowRight />
                    </div>

                  </div>

                </Link>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
