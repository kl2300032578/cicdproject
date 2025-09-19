import React from "react";

const services = [
  {
    title: "Toilet Cleaning",
    emoji: "🚽",
    description: "Thorough cleaning and sanitization of toilets.",
  },
  {
    title: "Shower & Bathtub Cleaning",
    emoji: "🛁",
    description: "Deep cleaning of showers and bathtubs to remove grime.",
  },
  {
    title: "Tile & Grout Cleaning",
    emoji: "🧽",
    description: "Removing dirt and mold from tiles and grout lines.",
  },
  {
    title: "Sink & Faucet Cleaning",
    emoji: "🚰",
    description: "Polishing and cleaning sinks and faucets for a sparkling finish.",
  },
  {
    title: "Mirror Cleaning",
    emoji: "🪞",
    description: "Streak-free cleaning of bathroom mirrors.",
  },
  {
    title: "Bathroom Sanitization",
    emoji: "🧴",
    description: "Complete sanitization to keep your bathroom hygienic and safe.",
  },
];

function BathroomCleaning() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Bathroom Cleaning Services</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        {services.map(({ title, emoji, description }, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "16px",
              width: "220px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>{emoji}</div>
            <h3>{title}</h3>
            <p style={{ fontSize: "14px", color: "#555" }}>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BathroomCleaning;
