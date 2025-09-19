import React from "react";

const features = [
  {
    title: "Home Wiring & Repairs",
    emoji: "💡",
    description: "Safe and efficient wiring and electrical repairs for your home.",
  },
  {
    title: "Fan & Light Installation",
    emoji: "🛠️",
    description: "Professional installation of fans, lights, and fixtures.",
  },
  {
    title: "Appliance Repair",
    emoji: "🔌",
    description: "Repair of electrical appliances to keep them running smoothly.",
  },
  {
    title: "Smart Home Device Setup",
    emoji: "📱",
    description: "Installation and setup of smart home devices for convenience.",
  },
  {
    title: "Circuit Breaker Services",
    emoji: "⚡",
    description: "Installation and troubleshooting of circuit breakers.",
  },
  {
    title: "Emergency Electrical Services",
    emoji: "🚨",
    description: "24/7 emergency electrical repair and support.",
  },
];

function Electrical() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Electrical Services</h2>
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

export default Electrical;
