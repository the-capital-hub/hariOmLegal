
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Users,
  Scale,
  ArrowRight,
  UserRound,
  MessageSquare,
  Gavel,
  Clock3,
} from "lucide-react";

import "./ContactCTA.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const practiceAreas = [
  "Family Law",
  "Civil Litigation & Dispute Resolution",
  "Corporate Law & Advisory",
  "Commercial Law & Contract Management",
  "Criminal Law & Defence",
  "Intellectual Property Rights",
];

const offices = [
  {
    city: "Bengaluru Head Office",
    address:
      "No. 319/3, 5th Floor, 20th C Main Road, 80 Feet Road, Opp. Indoor Stadium, Koramangala 8th Block, Bengaluru 560 095",
  },
  {
    city: "Hyderabad",
    address: "No. 21/898, Petlabruz, Purnapul, Hyderabad 500 002",
  },
  {
    city: "Pune",
    address: "No. 107/2, Tophakhana, Shivajinagar, Pune 411 005",
  },
  {
    city: "Chennai",
    address: "No. 04, George Town, Chennai 600 104",
  },
];

const ContactCTA = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your backend or email service here.
    alert("Thank you. Your enquiry form is ready for submission.");
  };

  const scrollToForm = () => {
    document.getElementById("contact-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="hol-contact" id="contact">

      {/* CTA Banner */}

      <div className="hol-contact-banner">
        <div className="hol-contact-banner-pattern">
          <Scale />
        </div>

        <div className="hol-contact-banner-inner">

          <div className="hol-contact-banner-content">
            <Eyebrow>LET'S CONNECT</Eyebrow>

            <h2>
              Let's Discuss Your
              <span> Legal Needs</span>
            </h2>

            <p>
              Get dependable legal guidance from an experienced team
              committed to protecting your rights and interests.
            </p>

            <div className="hol-contact-benefits">

              <div className="hol-contact-benefit">
                <ShieldCheck />
                <span>
                  Trusted
                  <strong>Legal Guidance</strong>
                </span>
              </div>

              <div className="hol-contact-benefit">
                <Users />
                <span>
                  Experienced
                  <strong>Legal Team</strong>
                </span>
              </div>

              <div className="hol-contact-benefit">
                <Scale />
                <span>
                  Client Focused
                  <strong>Approach</strong>
                </span>
              </div>

            </div>
          </div>

          <div className="hol-contact-banner-action">
            <div className="hol-contact-action-icon">
              <Gavel />
            </div>

            <h3>
              Need Legal
              <span>Assistance?</span>
            </h3>

            <p>
              Take the first step towards the right legal solution.
            </p>

            <button
              type="button"
              className="hol-contact-cta"
              onClick={scrollToForm}
            >
              Book a Consultation
              <ArrowRight />
            </button>
          </div>

        </div>
      </div>

      {/* Contact and Enquiry Area */}

      <div className="hol-contact-container">

        <div className="hol-contact-section-heading">
          <Eyebrow>CONTACT OUR TEAM</Eyebrow>

          <h2>
            We Are Here to <span>Help You</span>
          </h2>

          <p>
            Connect with our legal team to discuss your requirements
            and find the right way forward.
          </p>
        </div>

        <div className="hol-contact-layout">

          {/* Left Contact Information */}

          <div className="hol-contact-details">

            <div className="hol-contact-details-heading">
              <h3>Get in Touch</h3>
              <p>
                Reach out to us through any of the following channels.
              </p>
            </div>

            <a
              href="tel:8123838480"
              className="hol-contact-detail-card"
            >
              <span className="hol-contact-detail-icon">
                <Phone />
              </span>

              <span className="hol-contact-detail-text">
                <strong>Call Our Team</strong>
                <span>81238 38480</span>
              </span>

              <ArrowRight className="hol-contact-detail-arrow" />
            </a>

            <a
              href="mailto:info@hariomlegal.in"
              className="hol-contact-detail-card"
            >
              <span className="hol-contact-detail-icon">
                <Mail />
              </span>

              <span className="hol-contact-detail-text">
                <strong>Email Us</strong>
                <span>info@hariomlegal.in</span>
              </span>

              <ArrowRight className="hol-contact-detail-arrow" />
            </a>

            <div className="hol-contact-office-heading">
              <MapPin />
              <h4>Our Office Locations</h4>
            </div>

            <div className="hol-contact-offices">
              {offices.map((office) => (
                <div className="hol-contact-office" key={office.city}>
                  <span className="hol-contact-office-dot"></span>

                  <div>
                    <strong>{office.city}</strong>
                    <p>{office.address}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hol-contact-confidential">
              <ShieldCheck />
              <p>
                Your enquiry and personal information will be treated
                with professional confidentiality.
              </p>
            </div>

          </div>

          {/* Right Enquiry Form */}

          <div className="hol-contact-form-wrap" id="contact-enquiry">

            <form
              className="hol-contact-form"
              onSubmit={handleSubmit}
            >

              <div className="hol-form-top">
                <span className="hol-form-icon">
                  <MessageSquare />
                </span>

                <div>
                  <h3>
                    Send an <span>Enquiry</span>
                  </h3>
                  <p>
                    Tell us how we can assist you.
                  </p>
                </div>
              </div>

              <div className="hol-form-grid">

                <label className="hol-input-field">
                  <UserRound />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="hol-input-field">
                  <Phone />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone *"
                    autoComplete="tel"
                    required
                  />
                </label>

                <label className="hol-input-field full">
                  <Mail />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    autoComplete="email"
                    required
                  />
                </label>

                <label className="hol-input-field full">
                  <Gavel />

                  <select
                    name="practiceArea"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select Practice Area *
                    </option>

                    {practiceAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="hol-input-field hol-message-field full">
                  <MessageSquare />

                  <textarea
                    name="message"
                    placeholder="Tell us about your legal matter *"
                    rows="5"
                    required
                  />
                </label>

              </div>

              <button
                type="submit"
                className="hol-submit-btn"
              >
                Submit Enquiry
                <ArrowRight />
              </button>

              <div className="hol-form-note">
                <ShieldCheck />
                <span>
                  Your information will remain confidential.
                </span>
              </div>

            </form>

          </div>

        </div>
      </div>

    </section>
  );
};

export default ContactCTA;
