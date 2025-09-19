import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Orders() {
  const location = useLocation();
  const navigate = useNavigate();

  // Service passed from Cleaning page
  const service = location.state;

  // If no service data, show message or redirect back to services
  if (!service) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>No service selected</h2>
        <p>Please select a service first.</p>
        <button
          onClick={() => navigate("/cleaning")}
          style={{
            padding: "10px 20px",
            fontSize: "1rem",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Go to Cleaning Services
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Order Details</h1>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ textAlign: "center" }}>{service.icon}</div>
        <h2 style={{ marginTop: "16px" }}>{service.title}</h2>
        <p>{service.description}</p>
        <div style={{ marginTop: "16px", fontWeight: "600" }}>
          <p>Visiting Cost: ₹{service.price.visitingCost}</p>
          <p>Per Hour: ₹{service.price.perHour}</p>
          <p>Discount: ₹{service.price.discount}</p>
        </div>
      </div>
    </div>
  );
}

export default Orders;
