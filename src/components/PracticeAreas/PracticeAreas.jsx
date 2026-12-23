
import { ArrowRight, ArrowUpRight, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import "./PracticeAreas.css";
import services from "../../assets/home/services.png";

const featuredImage = services;

const slpPractice = {
  number: "SLP",
  slug: "supreme-court-litigation-slps",
  title: "Supreme Court Litigation & SLPs",
  description:
    "Assistance with Supreme Court matters, Special Leave Petitions, legal grounds analysis and procedural requirements.",
  icon: Scale,
};

/* Practice title to dedicated page slug */

const practiceSlugMap = [
  {
    match: /supreme court|special leave petition|\bslps\b/i,
    slug: "supreme-court-litigation-slps",
  },
  {
    match: /constitutional/i,
    slug: "constitutional-law",
  },
  {
    match: /civil law/i,
    slug: "civil-law",
  },
  {
    match: /criminal/i,
    slug: "criminal-law",
  },
  {
    match: /corporate|commercial/i,
    slug: "corporate-commercial-law",
  },
  {
    match: /real estate|property/i,
    slug: "real-estate-property-law",
  },
  {
    match: /family/i,
    slug: "family-law",
  },
  {
    match: /dispute|arbitration|mediation/i,
    slug: "dispute-resolution",
  },
  {
    match: /regulatory|compliance/i,
    slug: "regulatory-compliance",
  },
];

const getPracticeSlug = (practice) => {
  if (practice.slug) return practice.slug;

  const matchedPractice = practiceSlugMap.find((item) =>
    item.match.test(practice.title || "")
  );

  return matchedPractice?.slug || null;
};

/* Reusable practice link */

function PracticeAction({ slug, className, ariaLabel, children }) {
  if (slug) {
    return (
      <Link
        to={`/practice-areas/${slug}`}
        className={className}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href="#contact"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

export default function PracticeAreas({ practices = [] }) {
  // Preserve existing practice areas and avoid adding SLPs twice.

  const hasSlpPractice = practices.some((practice) =>
    /supreme court|special leave petition|\bslps\b/i.test(
      practice.title || ""
    )
  );

  const allPractices = hasSlpPractice
    ? practices
    : [...practices, slpPractice];

  const featured = allPractices[0];
  const remaining = allPractices.slice(1);

  return (
    <section
      className="hol-practices hol-section"
      id="practice-areas"
    >
      <div className="hol-practices-inner">

        {/* Section heading */}

        <header className="hol-practices-heading">
          <div className="hol-practices-heading-main">
            <div className="hol-practices-eyebrow">
              <span className="hol-practices-eyebrow-line" />
              OUR AREAS OF EXPERTISE
            </div>

            <h2>
              Legal matters.
              <br />
              <em>Considered carefully.</em>
            </h2>
          </div>

          <p className="hol-practices-intro">
            Every situation deserves a considered approach.
            Explore our areas of practice and find the legal
            guidance relevant to your needs.
          </p>
        </header>

        <div className="hol-practices-layout">

          {/* Featured practice */}

          {featured && (
            <article className="hol-practice-featured">
              <div className="hol-practice-featured-image">
                <img
                  src={featuredImage}
                  alt="Legal books and documents in a professional law office"
                  loading="lazy"
                />

                <div className="hol-practice-featured-overlay" />

                <div className="hol-featured-topline">
                  <span>FEATURED PRACTICE</span>

                  <span>
                    01 / {String(allPractices.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="hol-featured-content">
                  <div className="hol-featured-icon">
                    {featured.icon &&
                      (() => {
                        const Icon = featured.icon;
                        return (
                          <Icon size={24} strokeWidth={1.4} />
                        );
                      })()}
                  </div>

                  <h3>{featured.title}</h3>

                  <p>{featured.description}</p>

                  <PracticeAction
                    slug={getPracticeSlug(featured)}
                    className="hol-featured-link"
                    ariaLabel={`Explore ${featured.title}`}
                  >
                    <span>EXPLORE PRACTICE AREA</span>
                    <ArrowUpRight size={17} />
                  </PracticeAction>
                </div>

                <span className="hol-featured-watermark">
                  H O L
                </span>
              </div>
            </article>
          )}

          {/* Remaining practice areas */}

          <div className="hol-practices-list">
            <div className="hol-practices-list-heading">
              <span>OUR SERVICES</span>

              <span>
                {String(remaining.length).padStart(2, "0")} AREAS
              </span>
            </div>

            {remaining.map((practice, index) => {
              const Icon = practice.icon;
              const slug = getPracticeSlug(practice);

              return (
                <article
                  className="hol-practice-row"
                  key={practice.number ?? practice.title}
                >
                  <span className="hol-practice-row-number">
                    {String(index + 2).padStart(2, "0")}
                  </span>

                  <div className="hol-practice-row-icon">
                    {Icon && (
                      <Icon size={21} strokeWidth={1.45} />
                    )}
                  </div>

                  <div className="hol-practice-row-copy">
                    <h3>{practice.title}</h3>
                    <p>{practice.description}</p>
                  </div>

                  <PracticeAction
                    slug={slug}
                    className="hol-practice-row-link"
                    ariaLabel={`Explore ${practice.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </PracticeAction>
                </article>
              );
            })}

            {/* Contact CTA */}

            <a
              href="/contact"
              className="hol-practices-contact"
            >
              <span>Need guidance on your matter?</span>

              <strong>
                Speak with our team
                <ArrowRight size={16} />
              </strong>
            </a>
          </div>
        </div>

        {/* Section footer */}

        <div className="hol-practices-footer">
          <span>HARI OM LEGAL</span>
          <span>CLARITY IN LAW. CONFIDENCE IN ACTION.</span>
        </div>

      </div>
    </section>
  );
}
