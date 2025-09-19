import React from "react";
import { useNavigate } from "react-router-dom";
import "./Services.css"; // Optional styling

const services = [
  {
    title: "Home Cleaning",
    emoji: "🏠",
    description: "Professional cleaning to keep your home spotless.",
    path: "/cleaning",
  },
  {
    title: "Washing",
    emoji: "🧺",
    description: "Efficient laundry and washing services for your clothes.",
    path: "/washing", // fixed to lowercase path
  },
  {
    title: "Bathroom Cleaning",
    emoji: "🛁",
    description: "Sanitization and deep cleaning for your bathroom.",
    path: "/bathroom-cleaning",
  },
  {
    title: "Electrical Repairs",
    emoji: "🔌",
    description: "Reliable electrical repair and maintenance services.",
    path: "/electrical",
  },
  {
    title: "Plumbing",
    emoji: "🛠️",
    description: "Expert plumbing services to fix leaks and clogs.",
    path: "/plumbing",
  },
  {
    title: "Window Cleaning",
    emoji: "🪟",
    description: "Crystal-clear window cleaning for a brighter home.",
    path: "/window-cleaning",
  },
];

const cardStyle = {
  cursor: "pointer",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "16px",
  width: "220px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  textAlign: "center",
  userSelect: "none",
  transition: "transform 0.2s, box-shadow 0.2s",
};

function Services() {
  const navigate = useNavigate();

  const handleKeyPress = (e, path) => {
    if (e.key === "Enter" || e.key === " ") {
      navigate(path);
    }
  };

  return (
    <section className="services" style={{ padding: "20px" }}>
      <h2>Our Services</h2>
      <div
        className="services-cards"
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {services.map(({ title, emoji, description, path }, index) => (
          <div
            key={index}
            role="button"
            tabIndex={0}
            aria-label={`Navigate to ${title}`}
            onClick={() => navigate(path)}
            onKeyDown={e => handleKeyPress(e, path)}
            style={cardStyle}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>{emoji}</div>
            <h3>{title}</h3>
            <p style={{ fontSize: "14px", color: "#555" }}>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
