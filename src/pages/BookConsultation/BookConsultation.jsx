
import React, { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Phone,
  Mail,
  User,
  MapPin,
  MessageSquare,
  Scale,
  ShieldCheck,
  Users,
  Target,
  Headset,
  Gavel,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./BookConsultation.css";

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

const officeLocations = [
  "Bengaluru Head Office",
  "Hyderabad Branch Office",
  "Pune Branch Office",
  "Chennai Branch Office",
];

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

const benefits = [
  {
    icon: Scale,
    title: "Expert Legal Advice",
    description:
      "Practical, clear and result oriented legal guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Confidential & Secure",
    description:
      "Your information is handled with complete privacy.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "A trusted team of legal professionals across key practice areas.",
  },
  {
    icon: Target,
    title: "Solution Focused",
    description:
      "Well planned legal strategies for your specific needs.",
  },
];

const processSteps = [
  {
    icon: CalendarDays,
    number: "01",
    title: "Book Appointment",
    description:
      "Share your details and preferred time.",
  },
  {
    icon: Headset,
    number: "02",
    title: "Confirm with Our Team",
    description:
      "Our team will get in touch to confirm your slot.",
  },
  {
    icon: Gavel,
    number: "03",
    title: "Consult & Proceed",
    description:
      "Discuss your matter with our legal expert.",
  },
];

const BookConsultation = () => {
  const pageRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practice: "",
    date: "",
    time: "",
    office: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");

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

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Consultation Request | ${formData.name}`
    );

    const body = encodeURIComponent(
      `CONSULTATION REQUEST\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Practice Area: ${formData.practice}\n` +
      `Preferred Date: ${formData.date}\n` +
      `Preferred Time: ${formData.time}\n` +
      `Office Location: ${formData.office}\n\n` +
      `Description:\n${formData.message}`
    );

    window.location.href =
      `mailto:info@hariomlegal.in?subject=${subject}&body=${body}`;

    setFormStatus(
      "Your email application has been opened. Please send the prepared request to complete your booking inquiry."
    );
  };

  return (
    <main className="hol-booking" ref={pageRef}>

      {/* HERO SECTION */}

      <section className="hol-booking-hero">
        <div className="hol-booking-hero-image" />
        <div className="hol-booking-hero-overlay" />

        <div className="hol-booking-hero-content">

          <div data-reveal="up">
            <Eyebrow>BOOK A CONSULTATION</Eyebrow>
          </div>

          <h1 data-reveal="up">
            Schedule a Legal
            <br />
            <span>Consultation</span> with Us.
          </h1>

          <p data-reveal="up">
            Get expert advice, discuss your matter and
            explore the best legal way forward.
          </p>

        </div>
      </section>

      {/* BOOKING FORM AND BENEFITS */}

      <section className="hol-booking-main">
        <div className="hol-booking-main-grid">

          {/* BOOKING FORM */}

          <div
            className="hol-booking-form-card"
            data-reveal="left"
          >

            <div className="hol-booking-form-heading">

              <Eyebrow>CONSULTATION BOOKING</Eyebrow>

              <h2>
                Book a <span>Consultation</span>
              </h2>

              <p>
                Fill in your details and our team will
                confirm your appointment shortly.
              </p>

            </div>

            <form
              className="hol-booking-form"
              onSubmit={handleSubmit}
            >

              <div className="hol-booking-fields">

                {/* NAME */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-name">
                    Your Name <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <User />

                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-email">
                    Email Address <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <Mail />

                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                {/* PHONE */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <Phone />

                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                {/* PRACTICE AREA */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-practice">
                    Practice Area <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <Scale />

                    <select
                      id="booking-practice"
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

                {/* DATE */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-date">
                    Preferred Date <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <CalendarDays />

                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={minDate}
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* TIME */}

                <div className="hol-booking-field">
                  <label htmlFor="booking-time">
                    Preferred Time <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <Clock3 />

                    <select
                      id="booking-time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select a time
                      </option>

                      {timeSlots.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* OFFICE */}

                <div className="hol-booking-field hol-booking-full">
                  <label htmlFor="booking-office">
                    Office Location <span>*</span>
                  </label>

                  <div className="hol-booking-input">
                    <MapPin />

                    <select
                      id="booking-office"
                      name="office"
                      value={formData.office}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select office location
                      </option>

                      {officeLocations.map((office) => (
                        <option key={office} value={office}>
                          {office}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* MESSAGE */}

                <div className="hol-booking-field hol-booking-full">
                  <label htmlFor="booking-message">
                    Brief Description of Your Matter <span>*</span>
                  </label>

                  <div className="hol-booking-input hol-booking-textarea">
                    <MessageSquare />

                    <textarea
                      id="booking-message"
                      name="message"
                      rows="3"
                      placeholder="Tell us about your legal requirement..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

              </div>

              <button
                type="submit"
                className="hol-booking-submit"
              >
                <CalendarDays />
                Book My Consultation
                <ArrowRight />
              </button>

              {formStatus && (
                <p
                  className="hol-booking-status"
                  role="status"
                >
                  {formStatus}
                </p>
              )}

              <p className="hol-booking-privacy">
                Your information will be kept confidential
                and used only for your consultation inquiry.
              </p>

            </form>
          </div>

          {/* WHY CONSULT WITH US */}

          <aside
            className="hol-booking-benefits"
            data-reveal="right"
          >

            <div className="hol-booking-benefits-heading">
              <Eyebrow>WHY CONSULT WITH US</Eyebrow>

              <h2>
                Get the Right
                <br />
                <span>Legal Guidance.</span>
              </h2>
            </div>

            <div className="hol-booking-benefit-list">

              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    className="hol-booking-benefit"
                    key={benefit.title}
                    data-reveal="up"
                    style={{
                      "--reveal-delay": `${index * 100}ms`,
                    }}
                  >
                    <div className="hol-booking-benefit-icon">
                      <Icon />
                    </div>

                    <div className="hol-booking-benefit-content">
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </div>
                );
              })}

            </div>

            <div className="hol-booking-benefit-watermark">
              <Scale />
            </div>

          </aside>

        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="hol-booking-process">

        <div className="hol-booking-process-inner">

          <div
            className="hol-booking-process-heading"
            data-reveal="left"
          >
            <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>

            <h2>
              A Simple &
              <br />
              <span>Transparent Process.</span>
            </h2>
          </div>

          <div className="hol-booking-process-steps">

            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <React.Fragment key={step.number}>

                  <div
                    className="hol-booking-step"
                    data-reveal="up"
                    style={{
                      "--reveal-delay": `${index * 130}ms`,
                    }}
                  >
                    <div className="hol-booking-step-icon">
                      <Icon />
                    </div>

                    <span className="hol-booking-step-number">
                      {step.number}
                    </span>

                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>

                  {index !== processSteps.length - 1 && (
                    <div className="hol-booking-step-arrow">
                      <ChevronRight />
                    </div>
                  )}

                </React.Fragment>
              );
            })}

          </div>

        </div>
      </section>

      {/* CALL ASSISTANCE BANNER */}

      <section className="hol-booking-assistance">

        <div className="hol-booking-assistance-image" />
        <div className="hol-booking-assistance-overlay" />

        <div className="hol-booking-assistance-inner">

          <div
            className="hol-booking-assistance-icon"
            data-reveal="left"
          >
            <Headset />
          </div>

          <div
            className="hol-booking-assistance-title"
            data-reveal="up"
          >
            <h2>
              Need Help in
              <br />
              Booking a Consultation?
            </h2>
          </div>

          <div
            className="hol-booking-assistance-copy"
            data-reveal="right"
          >
            <p>
              Our team is available to assist you with
              appointment scheduling and any queries.
            </p>
          </div>

          <a
            href="tel:+918123838480"
            className="hol-booking-call-button"
          >
            <Phone />
            Call Us Now
          </a>

        </div>
      </section>

    </main>
  );
};

export default BookConsultation;
