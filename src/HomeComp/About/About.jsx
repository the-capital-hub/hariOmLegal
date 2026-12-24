
import React, { useEffect, useRef, useState } from "react";
import {
  Scale,
  Handshake,
  Award,
  ArrowRight,
} from "lucide-react";
import "./About.css";

const values = [
  {
    icon: <Handshake />,
    title: "Our Approach",
    description: "Client focused, practical and solution oriented.",
  },
  {
    icon: <Scale />,
    title: "Our Values",
    description: "Integrity, transparency and professionalism.",
  },
  {
    icon: <Award />,
    title: "Our Commitment",
    description: "Protecting rights and delivering dependable outcomes.",
  },
];

const statistics = [
  { number: 4, label: "Office Cities" },
  { number: 8, label: "Languages" },
  { number: 6, label: "Practice Areas" },
  { number: 1, label: "Head Office", detail: "Bengaluru" },
];

const AnimatedNumber = ({ number, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const duration = 1400;
    const startTime = performance.now();
    let frame;

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(eased * number));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setCount(number);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [active, number]);

  return <>{String(count).padStart(2, "0")}</>;
};

export default function About() {
  const statsRef = useRef(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setStatsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hol-about" id="about">
      <div className="hol-about-container">

        {/* LEFT IMAGE COMPOSITION */}

        <div className="hol-about-visual">
          <div className="hol-about-office-image">
            <img
              src="/images/about-office.png"
              alt="Hari Om Legal office"
              loading="lazy"
            />
          </div>

          <div className="hol-about-justice-image">
            <img
              src="/images/about-justice.png"
              alt="Scales of justice and legal books"
              loading="lazy"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}

        <div className="hol-about-content">
          <div className="hol-about-label">
            <Scale size={23} strokeWidth={1.8} />
            <span>ABOUT US</span>
          </div>

          <h2 className="hol-about-title">
            Who We <span>Are</span>
          </h2>

          <div className="hol-about-title-underline" />

          <p className="hol-about-description">
            Hari Om Legal is a law firm headquartered in Bengaluru,
            with offices in Pune, Hyderabad and Chennai. We provide
            comprehensive legal services to individuals, businesses
            and organisations, with a focus on practical guidance
            and client focused representation.
          </p>

          {/* VALUES */}

          <div className="hol-about-values">
            {values.map((item) => (
              <div className="hol-about-value" key={item.title}>
                <div className="hol-about-value-icon">
                  {item.icon}
                </div>

                <div className="hol-about-value-text">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* STATISTICS */}

          <div className="hol-about-statistics" ref={statsRef}>
            {statistics.map((item) => (
              <div className="hol-about-stat" key={item.label}>
                <h3>
                  <AnimatedNumber
                    number={item.number}
                    active={statsActive}
                  />
                </h3>

                <p>{item.label}</p>

                {item.detail && <span>{item.detail}</span>}
              </div>
            ))}
          </div>

          {/* CTA */}

          <a href="/about" className="hol-about-cta">
            <span>Learn More About Us</span>
            <ArrowRight size={23} />
          </a>
        </div>
      </div>
    </section>
  );
}
