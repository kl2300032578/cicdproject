import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: (
      <img
        src="https://img.icons8.com/plasticine/100/toilet-bowl.png"
        alt="Toilet"
        style={{ width: "100%", height: "auto" }}
      />
    ),
    title: "Toilet Cleaning",
    description: "Thorough cleaning and sanitization of toilets.",
    link: "/orders",
    price: { visitingCost: 750, perHour: 1000, discount: 500 },
  },
  {
    icon: (
      <img
        src="https://img.icons8.com/plasticine/100/bathtub.png"
        alt="Shower & Bathtub"
        style={{ width: "100%", height: "auto" }}
      />
    ),
    title: "Shower & Bathtub Cleaning",
    description: "Deep cleaning of showers and bathtubs to remove grime.",
    link: "/orders",
    price: { visitingCost: 750, perHour: 1000, discount: 500 },
  },
  {
    icon: (
      <img
        src="https://img.icons8.com/plasticine/100/tile.png"
        alt="Tile & Grout"
        style={{ width: "100%", height: "auto" }}
      />
    ),
    title: "Tile & Grout Cleaning",
    description: "Removing dirt and mold from tiles and grout lines.",
    link: "/orders",
    price: { visitingCost: 750, perHour: 1000, discount: 500 },
  },
  {
    icon: (
      <img
        src="https://img.icons8.com/plasticine/100/sink.png"
        alt="Sink & Faucet"
        style={{ width: "100%", height: "auto" }}
      />
    ),
    title: "Sink & Faucet Cleaning",
    description: "Polishing and cleaning sinks and faucets for a sparkling finish.",
    link: "/orders",
    price: { visitingCost: 750, perHour: 1000, discount: 500 },
  },
];

function Cleaning() {
  const containerStyle = {
    padding: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "24px",
    fontSize: "2rem",
    fontWeight: "600",
    color: "#333",
  };

  const servicesContainerStyle = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const serviceCardStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "24px 16px",
    width: "220px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
  };

  const serviceIconWrapperStyle = {
    marginBottom: "12px",
    width: "120px",
    height: "120px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const serviceTitleStyle = {
    fontSize: "1.1rem",
    fontWeight: "600",
    marginBottom: "8px",
    color: "inherit",
  };

  const serviceDescriptionStyle = {
    fontSize: "14px",
    color: "#555",
  };

  return (
    <section style={containerStyle}>
      <h2 style={titleStyle}>Bathroom Cleaning Services</h2>
      <div style={servicesContainerStyle}>
        {services.map((service, index) => (
          <Link
            key={index}
            to={service.link}
            state={service}
            style={{ textDecoration: "none", color: "inherit" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.05)";
            }}
          >
            <div style={serviceCardStyle}>
              <div style={serviceIconWrapperStyle}>{service.icon}</div>
              <h3 style={serviceTitleStyle}>{service.title}</h3>
              <p style={serviceDescriptionStyle}>{service.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Cleaning;
