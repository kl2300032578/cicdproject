import React from "react";

const services = [
  {
    title: "Clothes Washing",
    emoji: "👕",
    description: "Professional washing and care for your everyday clothes.",
  },
  {
    title: "Dry Cleaning",
    emoji: "🧥",
    description: "Gentle and thorough dry cleaning for delicate fabrics.",
  },
  {
    title: "Curtain Washing",
    emoji: "🪟",
    description: "Cleaning and refreshing curtains to brighten your rooms.",
  },
  {
    title: "Carpet Washing",
    emoji: "🧼",
    description: "Deep cleaning to remove dirt and stains from carpets.",
  },
  {
    title: "Bed Linen Washing",
    emoji: "🛏️",
    description: "Fresh and hygienic washing of bed sheets and pillow covers.",
  },
  {
    title: "Sofa Upholstery Cleaning",
    emoji: "🛋️",
    description: "Expert cleaning of sofas to keep your living area fresh.",
  },
];

function Washing() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Washing Services</h2>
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

export default Washing;
