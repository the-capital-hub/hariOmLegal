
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

      <div className="hol-contact-main">

        <div className="hol-contact-visual">
          <div className="hol-contact-overlay"></div>

          <div className="hol-contact-content">

            
        <Eyebrow>GET IN TOUCH
</Eyebrow>


            <h2>
              Let’s Discuss Your
              <span> Legal Needs</span>
            </h2>

            <p className="hol-contact-description">
              Whether you need legal advice, representation
              or ongoing support, our experienced team is
              here to help. Reach out to us for a confidential
              consultation.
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
                  Client
                  <strong>Focused Approach</strong>
                </span>
              </div>

            </div>

            <button
              className="hol-contact-cta"
              onClick={scrollToForm}
            >
              Book a Consultation
              <ArrowRight />
            </button>

          </div>
        </div>

        <div className="hol-contact-form-wrap" id="contact-enquiry">

          <form
            className="hol-contact-form"
            onSubmit={handleSubmit}
          >

            <div className="hol-form-heading-line"></div>

            <h3>
              Send Us an <span>Enquiry</span>
            </h3>

            <p>
              Share a few details and our legal team will
              get back to you shortly.
            </p>

            <div className="hol-form-grid">

              <label className="hol-input-field">
                <UserRound />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  required
                />
              </label>

              <label className="hol-input-field">
                <Phone />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone *"
                  required
                />
              </label>

              <label className="hol-input-field full">
                <Mail />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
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
                  placeholder="Your Message *"
                  rows="4"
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

            <span className="hol-form-note">
              Your information will be treated confidentially.
            </span>

          </form>

        </div>

      </div>

      

    </section>
  );
};

export default ContactCTA;
