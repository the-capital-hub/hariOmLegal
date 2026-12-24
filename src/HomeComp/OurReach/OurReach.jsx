
import React from "react";
import { MapPin } from "lucide-react";
import "./OurReach.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const leftOffices = [
  {
    city: "Bengaluru",
    type: "HEAD OFFICE",
    image: "/images/bengaluru-office.jpg",
    featured: true,
  },
  {
    city: "Pune",
    type: "BRANCH OFFICE",
    image: "/images/pune-office.jpg",
  },
];

const rightOffices = [
  {
    city: "Hyderabad",
    type: "BRANCH OFFICE",
    image: "/images/hyderabad-office.jpg",
  },
  {
    city: "Chennai",
    type: "BRANCH OFFICE",
    image: "/images/chennai-office.jpg",
  },
];

const mapLocations = [
  {
    city: "PUNE",
    type: "BRANCH OFFICE",
    className: "pune",
    labelSide: "left",
  },
  {
    city: "HYDERABAD",
    type: "BRANCH OFFICE",
    className: "hyderabad",
    labelSide: "right",
  },
  {
    city: "BENGALURU",
    type: "HEAD OFFICE",
    className: "bengaluru",
    labelSide: "left",
    featured: true,
  },
  {
    city: "CHENNAI",
    type: "BRANCH OFFICE",
    className: "chennai",
    labelSide: "right",
  },
];

const OfficeCard = ({ office }) => (
  <article className="hol-reach-card">
    <div className="hol-reach-card-image">
      <img src={office.image} alt={`${office.city} office`} />
    </div>

    <div className="hol-reach-card-content">
      <div className="hol-reach-card-pin">
        <MapPin size={34} fill="currentColor" strokeWidth={2.5} />
      </div>

      <div className="hol-reach-card-text">
        <h3>{office.city}</h3>

        <span className={office.featured ? "head-office" : ""}>
          {office.type}
        </span>
      </div>
    </div>
  </article>
);

const MapMarker = ({ location }) => (
  <div className={`hol-reach-marker ${location.className}`}>
    <span className="hol-reach-marker-pin">
      <MapPin size={35} fill="#c62828" strokeWidth={2.5} />
    </span>

    <div
      className={`hol-reach-marker-label ${location.labelSide} ${
        location.featured ? "featured" : ""
      }`}
    >
      <strong>{location.city}</strong>
      <span>{location.type}</span>
    </div>
  </div>
);

const OurReach = () => {
  return (
    <section className="hol-reach-section">
      <div className="hol-reach-container">

        <div className="hol-reach-heading">
            <Eyebrow>OUR REACH</Eyebrow>
          
          <h2>
            Our Presence <span>Across India</span>
          </h2>

          <p>
            A strong multi city presence to deliver accessible, efficient
            and result driven legal services
            <br className="desktop-break" />
            across key business and judicial jurisdictions in India.
          </p>
        </div>

        <div className="hol-reach-main">

          <div className="hol-reach-column">
            {leftOffices.map((office) => (
              <OfficeCard key={office.city} office={office} />
            ))}
          </div>

          <div className="hol-reach-map-column">
            <div className="hol-reach-map">
              <img
                src="/images/india-map.png"
                alt="Map of India"
                className="hol-reach-india-image"
              />

              {mapLocations.map((location) => (
                <MapMarker
                  key={location.city}
                  location={location}
                />
              ))}
            </div>
          </div>

          <div className="hol-reach-column">
            {rightOffices.map((office) => (
              <OfficeCard key={office.city} office={office} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurReach;
