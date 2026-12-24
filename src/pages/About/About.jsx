import React, { useEffect, useRef, useState } from "react";
import {
  Scale,
  Search,
  Layers3,
  ShieldCheck,
  Award,
  Eye,
  Users,
  MapPin,
  MessageCircle,
  ArrowRight,
  BriefcaseBusiness,
  Handshake,
} from "lucide-react";

import "./About.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const offices = [
  {
    city: "Bengaluru",
    type: "HEAD OFFICE",
    address:
      "No. 319/3, 5th Floor, 20th C Main Road, 80 Feet Road, Opp. Indoor Stadium, Koramangala 8th Block, Bengaluru 560 095",
    image: "/images/bengaluru-office.jpg",
  },
  {
    city: "Hyderabad",
    type: "BRANCH OFFICE",
    address:
      "No. 21/898, Petlabruz, Purnapul, Hyderabad 500 002",
    image: "/images/hyderabad-office.jpg",
  },
  {
    city: "Pune",
    type: "BRANCH OFFICE",
    address:
      "No. 107/2, Tophakhana, Shivajinagar, Pune 411 005",
    image: "/images/pune-office.jpg",
  },
  {
    city: "Chennai",
    type: "BRANCH OFFICE",
    address:
      "No. 04, George Town, Chennai 600 104",
    image: "/images/chennai-office.jpg",
  },
];

const approachSteps = [
  {
    number: "01",
    title: "Understand the Matter",
    description:
      "We begin by understanding the facts and identifying the legal issues involved.",
    icon: Search,
  },
  {
    number: "02",
    title: "Build a Strategy",
    description:
      "We assess the applicable legal framework, available remedies and practical considerations.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Pursue the Right Solution",
    description:
      "We develop a suitable course of action and help clients understand their available options.",
    icon: Scale,
  },
];

const values = [
  {
    title: "Integrity",
    description:
      "We maintain professional integrity and ethical standards in every engagement.",
    icon: ShieldCheck,
  },
  {
    title: "Legal Excellence",
    description:
      "We approach every matter with careful preparation, legal knowledge and strategic thinking.",
    icon: Award,
  },
  {
    title: "Transparency",
    description:
      "We believe clients should have a clear understanding of their legal position and available options.",
    icon: Eye,
  },
  {
    title: "Client Commitment",
    description:
      "We build professional relationships based on trust, accessibility and consistent communication.",
    icon: Handshake,
  },
];

const languages = [
  "English",
  "Kannada",
  "Telugu",
  "Tamil",
  "Malayalam",
  "Marathi",
  "Hindi",
  "Marwari",
];

const statistics = [
  { value: 4, label: "Office Cities", suffix: "04" },
  { value: 8, label: "Languages", suffix: "08" },
  { value: 6, label: "Practice Areas", suffix: "06" },
];

const AnimatedNumber = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;

        started = true;
        const duration = 1200;
        const startTime = performance.now();

        const animate = (currentTime) => {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * value));

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(value);
          }
        };

        requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={numberRef} className="hol-about-stat-number">
      {String(count).padStart(2, "0")}
    </span>
  );
};

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = root.querySelectorAll("[data-reveal]");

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
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="hol-about-page" ref={pageRef}>
      {/* HERO */}

      <section className="hol-about-hero">
        <div className="hol-about-hero-overlay"></div>

        <div className="hol-about-hero-inner">
          <div className="hol-about-hero-content">
            <Eyebrow>ABOUT US</Eyebrow>

            <h1>
              A Trusted Legal Partner
            </h1>

            <p>
              For Individuals, Businesses &amp; Organisations
            </p>

            
          </div>
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}

      <section className="hol-about-intro hol-about-section">
        <div className="hol-about-container hol-about-intro-grid">
          <div
            className="hol-about-intro-image hol-reveal-image"
            data-reveal
          >
            <img
              src="/images/about-office.png"
              alt="Hari Om Legal office"
            />

            <div className="hol-about-image-label">
              <Scale size={19} />
              <span>Hari Om Legal</span>
            </div>
          </div>

          <div className="hol-about-intro-content" data-reveal>
            <Eyebrow>ABOUT HARI OM LEGAL</Eyebrow>

            <h2>
              A Multi City Legal Practice with a{" "}
              <span>Client Centric Approach</span>
            </h2>

            <div className="hol-about-intro-description">
              <p>
                Welcome to <strong>Hari Om Legal</strong>, a trusted
                law firm headquartered in Bengaluru, committed to
                delivering comprehensive, client focused and result
                oriented legal services.
              </p>

              <p>
                We understand that every legal matter is unique.
                Each case requires thoughtful analysis, strategic
                planning and a personalised approach. Our team works
                closely with clients to understand their circumstances
                and objectives and provide practical legal solutions.
              </p>
            </div>

            <div className="hol-about-statistics">
              {statistics.map((item) => (
                <div className="hol-about-stat" key={item.label}>
                  <div className="hol-about-stat-icon">
                    {item.label === "Office Cities" && (
                      <MapPin size={22} />
                    )}
                    {item.label === "Languages" && (
                      <MessageCircle size={22} />
                    )}
                    {item.label === "Practice Areas" && (
                      <BriefcaseBusiness size={22} />
                    )}
                  </div>

                  <div>
                    <AnimatedNumber
                      value={item.value}
                      suffix={item.suffix}
                    />
                    <span className="hol-about-stat-label">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}

      <section className="hol-about-approach hol-about-section">
        <div className="hol-about-container hol-about-approach-grid">
          <div
            className="hol-about-approach-heading"
            data-reveal
          >
            <Eyebrow>OUR APPROACH</Eyebrow>

            <h2>
              Understanding the Matter.
              <br />
              Building the Strategy.
              <br />
              Pursuing the <span>Right Solution.</span>
            </h2>
          </div>

          <div className="hol-about-approach-steps">
            {approachSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  className="hol-about-approach-card"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 150}ms` }}
                  key={step.number}
                >
                  <span className="hol-about-step-number">
                    {step.number}
                  </span>

                  <div className="hol-about-approach-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR REACH */}

      <section className="hol-about-reach hol-about-section">
        <div className="hol-about-container hol-about-reach-grid">
          <div className="hol-about-reach-intro" data-reveal>
            <Eyebrow>OUR REACH</Eyebrow>

            <h2>
              Our Presence
              <br />
              <span>Across India</span>
            </h2>

            <p>
              Hari Om Legal serves clients across major legal centres
              in India, with offices in Bengaluru, Hyderabad, Pune
              and Chennai.
            </p>

            <p>
              Our legal practice also extends to matters before
              courts across Bengaluru, Delhi, Chennai, Hyderabad
              and Pune.
            </p>
          </div>

          <div
            className="hol-about-map"
            data-reveal
          >
            <img
              src="/images/india-map.png"
              alt="Map of India showing Hari Om Legal office locations"
            />

            <span className="hol-map-marker hol-map-bengaluru">
              <i></i>
              <small>Bengaluru</small>
            </span>

            <span className="hol-map-marker hol-map-hyderabad">
              <i></i>
              <small>Hyderabad</small>
            </span>

            <span className="hol-map-marker hol-map-pune">
              <i></i>
              <small>Pune</small>
            </span>

            <span className="hol-map-marker hol-map-chennai">
              <i></i>
              <small>Chennai</small>
            </span>
          </div>

          <div className="hol-about-office-grid">
            {offices.map((office, index) => (
              <article
                className="hol-about-office-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 120}ms` }}
                key={office.city}
              >
                <div className="hol-about-office-image">
                  <img src={office.image} alt={`${office.city} office`} />
                </div>

                <div className="hol-about-office-details">
                  <div className="hol-about-office-title">
                    <MapPin size={18} />
                    <h3>{office.city}</h3>
                  </div>

                  <span
                    className={
                      office.type === "HEAD OFFICE"
                        ? "hol-office-tag hol-office-head"
                        : "hol-office-tag"
                    }
                  >
                    {office.type}
                  </span>

                  <p>{office.address}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}

      <section className="hol-about-values hol-about-section">
        <div className="hol-about-container">
          <div className="hol-about-values-heading" data-reveal>
            <Eyebrow>OUR VALUES</Eyebrow>
            <h2>
              The Principles Behind <span>Our Practice</span>
            </h2>
          </div>

          <div className="hol-about-values-grid">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="hol-about-value-card"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 120}ms` }}
                  key={item.title}
                >
                  <div className="hol-about-value-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION AND LANGUAGES */}

      <section className="hol-about-mission-language hol-about-section">
        <div className="hol-about-container hol-about-bottom-grid">
          <div
            className="hol-about-mission"
            data-reveal
          >
            <div className="hol-about-mission-overlay"></div>

            <div className="hol-about-mission-content">
              <Eyebrow>OUR MISSION</Eyebrow>

              <h2>
                To protect our clients' interests, uphold the rule of
                law, and deliver dependable legal solutions through
                knowledge, integrity and unwavering commitment.
              </h2>

              <span className="hol-about-mission-line"></span>
            </div>
          </div>

          <div
            className="hol-about-languages"
            data-reveal
          >
            <Eyebrow>LANGUAGES WE SERVE</Eyebrow>

            <h2>
              Clear Communication.
              <br />
              <span>Better Understanding.</span>
            </h2>

            <p>
              Our team serves clients in multiple languages to
              support clear and accessible communication.
            </p>

            <div className="hol-about-language-grid">
              {languages.map((language, index) => (
                <div
                  className="hol-about-language"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 70}ms` }}
                  key={language}
                >
                  <MessageCircle size={17} />
                  <span>{language}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;