
import React from "react";
import {
  Award,
  Trophy,
  Medal,
  ShieldCheck,
  Scale,
  ArrowUpRight,
} from "lucide-react";

import image1 from "../../assets/achivement/image1.png";
import image2 from "../../assets/achivement/image2.png";
import image3 from "../../assets/achivement/image3.png";
import image4 from "../../assets/achivement/image4.png";

import "./AwardsRecognition.css";

const awards = [
  {
    id: 1,
    image: image1,
    title: "Karnataka Educational Awards 2026",
    subtitle: "Excellence in Legal Services",
    icon: Trophy,
    type: "image",
  },
  {
    id: 2,
    image: image2,
    title: "Best Legal Mentor",
    subtitle: "Adv. Prabhu N. Savanur",
    icon: Medal,
    type: "image",
  },
  {
    id: 3,
    image: image3,
    title: "Certificate of Recognition",
    subtitle: "Hari Om Legal",
    icon: Award,
    type: "image",
  },
  {
    id: 4,
    image: image4,
    title: "Award of Appreciation",
    subtitle: "Hari Om Legal",
    icon: ShieldCheck,
    type: "image",
  },
  {
    id: 5,
    image: "/images/trademark-certificate.pdf",
    title: "Trade Mark Registration",
    subtitle: "Trade Mark No. 6199060 | Class 45",
    extra: "Registered on 27 November 2023",
    icon: Scale,
    type: "pdf",
  },
];

const AwardsRecognition = () => {
  return (
    <section className="hol-awards" id="awards">

      <div className="hol-awards-heading">
        <div className="hol-awards-eyebrow">
          <span></span>
          AWARDS & RECOGNITION
          <span></span>
        </div>

        <div className="hol-awards-heading-line"></div>

        <h2>
          Our Awards & <span>Recognition</span>
        </h2>

        <p>
          A testament to our commitment to legal excellence,
          professional integrity and trusted client service.
        </p>
      </div>

      <div className="hol-awards-main">

        <div className="hol-awards-visual">
          <div className="hol-awards-visual-overlay"></div>
        </div>

        <div className="hol-awards-list">

          {awards.map((item) => {
            const Icon = item.icon;

            return (
              <article className="hol-award-card" key={item.id}>

                <div className="hol-award-image-box">

                  {item.type === "pdf" ? (
                    <iframe
                      src={`${item.image}#toolbar=0&navpanes=0&scrollbar=0`}
                      title={item.title}
                      className="hol-award-pdf-preview"
                      loading="lazy"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                  )}

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    className="hol-award-view"
                    aria-label={`View ${item.title}`}
                  >
                    <ArrowUpRight />
                  </a>

                </div>

                <div className="hol-award-content">

                  <div className="hol-award-icon">
                    <Icon />
                  </div>

                  <h3>{item.title}</h3>

                  <span className="hol-award-line"></span>

                  <p>{item.subtitle}</p>

                  {item.extra && (
                    <small>{item.extra}</small>
                  )}

                </div>

              </article>
            );
          })}

        </div>

      </div>

      <div className="hol-awards-bottom-accent"></div>

    </section>
  );
};

export default AwardsRecognition;
