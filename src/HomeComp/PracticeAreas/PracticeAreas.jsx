
import React from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  Landmark,
  Gavel,
  BriefcaseBusiness,
  House,
  UsersRound,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

import "./PracticeAreas.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const practiceAreas = [
  {
    title: "Civil Litigation & Dispute Resolution",
    description:
      "Legal assistance for civil disputes, property matters and litigation.",
    image: "/images/civil-litigation.jpg",
    icon: Landmark,
    slug: "/services/civil-litigation",
  },
  {
    title: "Criminal Law & Defence",
    description:
      "Legal defence, bail applications and criminal proceedings.",
    image: "/images/criminal-law.jpg",
    icon: Gavel,
    slug: "/services/criminal-law",
  },
  {
    title: "Commercial Law & Contract Management",
    description:
      "Commercial agreements, contract drafting and dispute resolution.",
    image: "/images/commercial-law.jpg",
    icon: BriefcaseBusiness,
    slug: "/services/commercial-law",
  },
  {
    title: "Property Law & Real Estate",
    description:
      "Property transactions, title verification and real estate disputes.",
    image: "/images/real-estate-property.jpg",
    icon: House,
    slug: "/services/property-law",
  },
  {
    title: "Family Law",
    description:
      "Legal assistance in matrimonial, divorce and family related matters.",
    image: "/images/family-law.jpg",
    icon: UsersRound,
    slug: "/services/family-law",
  },
  {
    title: "Corporate Law & Advisory",
    description:
      "Corporate legal guidance, business advisory and compliance matters.",
    image: "/images/corporate-law.jpg",
    icon: Lightbulb,
    slug: "/services/corporate-law",
  },
];

const PracticeAreas = () => {
  return (
    <section className="hol-practice-section">

      {/* Decorative Background */}
      <div className="hol-practice-decor hol-practice-decor-left">
        <Landmark />
      </div>

      <div className="hol-practice-decor hol-practice-decor-right">
        <Scale />
      </div>

      <div className="hol-practice-container">

        {/* Section Heading */}
        <div className="hol-practice-heading">
          <Eyebrow>OUR LEGAL EXPERTISE</Eyebrow>

          <h2>
            Our Practice <span>Areas</span>
          </h2>

          <div className="hol-practice-heading-underline"></div>

          <p>
            Comprehensive legal services across a wide range of practice
            areas, delivering practical and thoughtful legal guidance
            for individuals and businesses.
          </p>
        </div>

        {/* Practice Area Cards */}
        <div className="hol-practice-grid">
          {practiceAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.slug}
                className="hol-practice-card"
                key={item.slug}
                style={{ "--card-index": index }}
              >
                <div className="hol-practice-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="hol-practice-image-corner"></span>
                </div>

                <div className="hol-practice-info">
                  <div className="hol-practice-icon">
                    <Icon size={35} strokeWidth={1.65} />
                  </div>

                  <span className="hol-practice-divider"></span>

                  <div className="hol-practice-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="hol-practice-arrow">
                    <ArrowRight size={19} strokeWidth={2} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="hol-practice-footer">
          <span className="hol-practice-footer-line"></span>

          <Link
            to="/practice-areas"
            className="hol-practice-view-all"
          >
            <span>View All Practice Areas</span>
            <ArrowRight size={22} />
          </Link>

          <span className="hol-practice-footer-line"></span>
        </div>

      </div>
    </section>
  );
};

export default PracticeAreas;
