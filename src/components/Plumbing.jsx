import React from "react";

const features = [
  {
    title: "Leak Repairs",
    emoji: "🔧",
    description: "Quick and reliable fixing of all types of leaks.",
  },
  {
    title: "Pipe Installation",
    emoji: "🚰",
    description: "Expert installation of new pipes for your plumbing system.",
  },
  {
    title: "Drain Unclogging",
    emoji: "🛠️",
    description: "Efficient removal of clogs to keep your drains flowing smoothly.",
  },
  {
    title: "Water Heater Installation",
    emoji: "🔥",
    description: "Professional installation of water heaters for your comfort.",
  },
  {
    title: "Emergency Plumbing",
    emoji: "⏰",
    description: "24/7 emergency services for urgent plumbing issues.",
  },
  {
    title: "Bathroom Renovation",
    emoji: "🚿",
    description: "Complete plumbing solutions for bathroom upgrades.",
  },
];

function Plumbing() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Plumbing Services</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        {features.map(({ title, emoji, description }, index) => (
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

export default Plumbing;
