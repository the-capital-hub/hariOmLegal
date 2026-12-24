
import React from "react";
import {
  Scale,
  Users,
  Award,
  Headset,
} from "lucide-react";

import "./OurCommitment.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const commitments = [
  {
    icon: Scale,
    title: "Integrity and Transparency",
    description:
      "Upholding the highest ethical standards with clear and honest communication.",
  },
  {
    icon: Users,
    title: "Client First Approach",
    description:
      "Understanding your needs and delivering practical, result oriented legal solutions.",
  },
  {
    icon: Award,
    title: "Professional Excellence",
    description:
      "A highly experienced team committed to quality, precision and strong outcomes.",
  },
  {
    icon: Headset,
    title: "Dedicated Legal Support",
    description:
      "Reliable, responsive and continuous support throughout your legal journey.",
  },
];

const OurCommitment = () => {
  return (
    <section className="hol-commitment-section">
      <div className="hol-commitment-container">

        <div className="hol-commitment-heading">
            <Eyebrow>
                OUR COMMITMENT
            </Eyebrow>
          
          <h2>
            Our Commitment to{" "}
            <span>Clients and Justice</span>
          </h2>

          <p>
            We are guided by strong professional values and a client
            centric approach, ensuring trusted, practical and effective
            legal solutions.
          </p>
        </div>

        <div className="hol-commitment-grid">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="hol-commitment-card"
                key={item.title}
                style={{ "--card-index": index }}
              >
                <div className="hol-commitment-icon">
                  <Icon size={37} strokeWidth={1.9} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="hol-commitment-card-line"></span>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OurCommitment;
