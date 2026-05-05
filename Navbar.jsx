import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      background: "#222",
      padding: "10px",
      color: "white"
    }}>
      <Link to="/" style={{ color: "white", margin: "10px" }}>Home</Link>
      <Link to="/stocks" style={{ color: "white", margin: "10px" }}>Stocks</Link>
      <Link to="/about" style={{ color: "white", margin: "10px" }}>About</Link>
    </nav>
  );
}

export default Navbar;