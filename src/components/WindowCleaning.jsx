import React from "react";

const services = [
  {
    title: "Glass Cleaning",
    emoji: "🪟",
    description: "Crystal-clear cleaning of all types of glass windows.",
  },
  {
    title: "Frame Cleaning",
    emoji: "🧼",
    description: "Thorough cleaning of window frames and sills.",
  },
  {
    title: "Screen Cleaning",
    emoji: "🕸️",
    description: "Removal of dust and debris from window screens.",
  },
  {
    title: "High-Rise Window Cleaning",
    emoji: "🏢",
    description: "Safe and professional cleaning for tall buildings.",
  },
  {
    title: "Streak-Free Finish",
    emoji: "✨",
    description: "Ensuring spotless, streak-free window surfaces.",
  },
  {
    title: "Water Spot Removal",
    emoji: "💧",
    description: "Effective removal of water spots and stains.",
  },
];

function WindowCleaning() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Window Cleaning Services</h2>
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

export default WindowCleaning;
