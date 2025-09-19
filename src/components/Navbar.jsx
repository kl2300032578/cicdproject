import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link style={styles.btn} to="/">Home</Link>
      <Link style={styles.btn} to="/login">Login</Link>
      <Link style={styles.btn} to="/signup">Signup</Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    padding: "15px",
    backgroundColor: "#007bff"
  },
  btn: {
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    background: "#fff",
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "bold",
    textDecoration: "none" // ✅ remove underline
  }
};

export default Navbar;
