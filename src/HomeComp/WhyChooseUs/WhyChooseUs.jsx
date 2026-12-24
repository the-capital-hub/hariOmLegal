
import React from "react";
import {
  Scale,
  MessageCircle,
  ShieldCheck,
  Layers,
  Users,
} from "lucide-react";

import "./WhyChooseUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const reasons = [
  {
    id: 1,
    title: "Personalised Legal Strategy",
    description:
      "Tailored and practical legal solutions designed around your individual needs.",
    icon: Scale,
  },
  {
    id: 2,
    title: "Clear Legal Guidance",
    description:
      "Straightforward legal advice with clarity at every step of the process.",
    icon: MessageCircle,
  },
  {
    id: 3,
    title: "Professional & Ethical Approach",
    description:
      "Every matter is handled with integrity, professionalism and confidentiality.",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Comprehensive Legal Support",
    description:
      "Reliable legal assistance across a wide range of practice areas.",
    icon: Layers,
  },
  {
    id: 5,
    title: "Client Commitment",
    description:
      "Your interests and objectives remain at the centre of our approach.",
    icon: Users,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="hol-why-section">
      <div className="hol-why-container">

        {/* HEADER */}

        <div className="hol-why-header">

          <div className="hol-why-heading-content">
            <Eyebrow text="WHY CHOOSE HARI OM LEGAL" />

            <h2 className="hol-why-title">
              Why Clients Choose
              <br />
              <span>Hari Om Legal</span>
            </h2>

            <p className="hol-why-description">
              We combine legal knowledge, practical strategies and
              a client focused approach to deliver dependable legal
              guidance for individuals and businesses.
            </p>
          </div>

        </div>

        {/* FEATURE CARDS */}

        <div className="hol-why-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article className="hol-why-card" key={reason.id}>

                <div className="hol-why-icon">
                  <Icon />
                </div>

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>

                <div className="hol-why-card-line"></div>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
