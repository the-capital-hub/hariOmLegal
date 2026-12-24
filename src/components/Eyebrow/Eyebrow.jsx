
import React from "react";
import "./Eyebrow.css";

const Eyebrow = ({
  children = "A MULTI CITY LAW FIRM",
  className = "",
  icon = true,
}) => {
  return (
    <div className={`hol-eyebrow ${className}`}>
      <span className="hol-eyebrow-dot"></span>

      {icon && (
        <svg
          className="hol-eyebrow-icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3V19M5 7H19M12 3L9 5H15L12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 7L2 14H8L5 7ZM19 7L16 14H22L19 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 19H15M7 22H17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      <span className="hol-eyebrow-text">{children}</span>

      <svg
        className="hol-eyebrow-arrow"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 17L17 7M7 7H17V17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default Eyebrow;
