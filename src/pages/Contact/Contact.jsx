
import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowRight,
  Send,
  Scale,
  CalendarDays,
  User,
  MessageSquare,
  Building2,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Contact.css";

const offices = [
  {
    city: "Bengaluru",
    type: "Head Office",
    address:
      "No. 319/3, 5th Floor, 20th ‘C’ Main Road, 80 Feet Road, Opp. Indoor Stadium, Koramangala 8th Block, Bengaluru 560 095",
    image: "/images/bengaluru-office.jpg",
  },
  {
    city: "Pune",
    type: "Branch Office",
    address:
      "No. 107/2, Tophakhana, Shivajinagar, Pune 411 005",
    image: "/images/pune-office.jpg",
  },
  {
    city: "Hyderabad",
    type: "Branch Office",
    address:
      "No. 21/898, Petlabruz, Purnapul, Hyderabad 500 002",
    image: "/images/hyderabad-office.jpg",
  },
  {
    city: "Chennai",
    type: "Branch Office",
    address:
      "No. 04, George Town, Chennai 600 104",
    image: "/images/chennai-office.jpg",
  },
];

const practiceAreas = [
  "Corporate and Commercial Law",
  "Civil Litigation",
  "Criminal Law",
  "Property and Real Estate",
  "Family and Matrimonial Law",
  "Intellectual Property Rights",
  "Employment and Labour Law",
  "Other Legal Matters",
];

const Contact = () => {
  const pageRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practice: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = root.querySelectorAll("[data-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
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
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Consultation Request from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Practice Area: ${formData.practice}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:info@hariomlegal.in?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="hol-contact" ref={pageRef}>

      {/* HERO */}

      <section className="hol-contact-hero">
        <div className="hol-contact-hero-image" />
        <div className="hol-contact-hero-overlay" />

        <div className="hol-contact-hero-content">
          <div data-reveal="up">
            <Eyebrow>CONTACT US</Eyebrow>
          </div>

          <h1 data-reveal="up">
            Let’s Discuss
            <br />
            Your <span>Legal Needs.</span>
          </h1>

          <p data-reveal="up">
            Get in touch with our team for clear,
            practical and result oriented legal guidance.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION AND FORM */}

      <section className="hol-contact-main">
        <div className="hol-contact-main-grid">

          {/* CONTACT DETAILS */}

          <div className="hol-contact-details" data-reveal="left">

            <Eyebrow>REACH OUT TO US</Eyebrow>

            <h2>Contact Information</h2>

            <p className="hol-contact-intro">
              We’re here to help you with legal advice,
              case inquiries and professional legal guidance.
            </p>

            <div className="hol-contact-detail-list">

              <a
                href="tel:+918123838480"
                className="hol-contact-detail-item"
              >
                <div className="hol-contact-detail-icon">
                  <Phone />
                </div>

                <div>
                  <h3>Call Us</h3>
                  <p>+91 81238 38480</p>
                </div>
              </a>

              <a
                href="mailto:info@hariomlegal.in"
                className="hol-contact-detail-item"
              >
                <div className="hol-contact-detail-icon">
                  <Mail />
                </div>

                <div>
                  <h3>Write to Us</h3>
                  <p>info@hariomlegal.in</p>
                </div>
              </a>

              <div className="hol-contact-detail-item">
                <div className="hol-contact-detail-icon">
                  <MapPin />
                </div>

                <div>
                  <h3>Head Office</h3>
                  <p>
                    No. 319/3, 5th Floor, 20th ‘C’ Main Road,
                    80 Feet Road, Koramangala 8th Block,
                    Bengaluru 560 095
                  </p>
                </div>
              </div>

              <div className="hol-contact-detail-item">
                <div className="hol-contact-detail-icon">
                  <Clock />
                </div>

                <div>
                  <h3>Office Hours</h3>
                  <p>
                    Monday to Saturday
                    <br />
                    By prior appointment
                  </p>
                </div>
              </div>

            </div>

            <div className="hol-contact-watermark">
              <Scale />
            </div>
          </div>

          {/* CONSULTATION FORM */}

          <div
            className="hol-contact-form-card"
            data-reveal="right"
          >
            <div className="hol-contact-form-heading">
              <Eyebrow>SEND US A MESSAGE</Eyebrow>

              <h2>
                Book a <span>Consultation</span>
              </h2>

              <p>
                Share your details and our team will
                get in touch with you.
              </p>
            </div>

            <form
              className="hol-contact-form"
              onSubmit={handleSubmit}
            >

              <div className="hol-contact-form-grid">

                <div className="hol-contact-field">
                  <label htmlFor="contact-name">
                    Your Name <span>*</span>
                  </label>

                  <div className="hol-contact-input-wrap">
                    <User />
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="hol-contact-field">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>

                  <div className="hol-contact-input-wrap">
                    <Mail />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="hol-contact-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="hol-contact-input-wrap">
                    <Phone />
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                <div className="hol-contact-field">
                  <label htmlFor="contact-practice">
                    Practice Area <span>*</span>
                  </label>

                  <div className="hol-contact-input-wrap">
                    <Scale />

                    <select
                      id="contact-practice"
                      name="practice"
                      value={formData.practice}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select a practice area
                      </option>

                      {practiceAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              <div className="hol-contact-field hol-contact-message-field">
                <label htmlFor="contact-message">
                  Your Message <span>*</span>
                </label>

                <div className="hol-contact-input-wrap hol-contact-textarea-wrap">
                  <MessageSquare />

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your legal requirement..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="hol-contact-submit"
              >
                <Send size={18} />
                Send Message
                <ArrowRight size={17} />
              </button>

              {submitted && (
                <p className="hol-contact-success" role="status">
                  Your email application has been opened.
                  Please send the prepared message to complete your inquiry.
                </p>
              )}

              <p className="hol-contact-form-note">
                Your information will be used only to respond
                to your inquiry.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* OFFICE LOCATIONS */}

      <section className="hol-contact-offices">

        <div
          className="hol-contact-office-heading"
          data-reveal="up"
        >
          <div>
            <Eyebrow>OUR LOCATIONS</Eyebrow>
            <h2>Our Offices</h2>
          </div>

          <p>
            We are present in major business hubs
            to serve our clients better.
          </p>
        </div>

        <div className="hol-contact-office-grid">

          {offices.map((office, index) => (
            <article
              className="hol-contact-office-card"
              key={office.city}
              data-reveal="up"
              style={{
                "--reveal-delay": `${index * 110}ms`,
              }}
            >
              <div className="hol-contact-office-image">
                <img
                  src={office.image}
                  alt={`${office.city} office location`}
                  loading="lazy"
                />
              </div>

              <div className="hol-contact-office-content">
                <div className="hol-contact-office-title">
                  <MapPin />

                  <div>
                    <h3>{office.city}</h3>
                    <span>{office.type}</span>
                  </div>
                </div>

                <p className="hol-contact-office-address">
                  {office.address}
                </p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    office.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hol-contact-office-link"
                  aria-label={`Find ${office.city} office on Google Maps`}
                >
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* LEGAL ASSISTANCE BANNER */}

      <section className="hol-contact-assistance">
        <div className="hol-contact-assistance-image" />
        <div className="hol-contact-assistance-overlay" />

        <div className="hol-contact-assistance-inner">

          <div
            className="hol-contact-assistance-icon"
            data-reveal="left"
          >
            <Scale />
          </div>

          <div
            className="hol-contact-assistance-heading"
            data-reveal="up"
          >
            <h2>
              Need Immediate
              <br />
              Legal Assistance?
            </h2>
          </div>

          <div
            className="hol-contact-assistance-copy"
            data-reveal="right"
          >
            <p>
              Get expert legal guidance for your matter.
              Our team is available to assist you.
            </p>
          </div>

          <a
            href="tel:+918123838480"
            className="hol-contact-call-button"
          >
            <Phone />
            Call Now
          </a>

        </div>
      </section>

    </main>
  );
};

export default Contact;
