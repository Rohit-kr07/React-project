import React from "react";
import Hbutton from "./HeaderButton";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <div
      style={{
        display: "flex",
        height: "90px",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px",
        backgroundColor: "#0A2463",
        color: "#fff",
        marginTop: "80px",
        
      }}
    >
      <p style={{ margin: 0 }}>©2025 WebTech Practice.Built for learning and growth</p>
     <div style={{ display: "flex", gap: "15px" }}>
        <a href="#about" style={{ textDecoration: "none" }}>
          <Hbutton label="About" />
        </a>
         <a href="#service" style={{ textDecoration: "none" }}>
          <Hbutton label="Service" />
        </a>
        <Hbutton label="Theme" />
        <Link to="/login" style={{ textDecoration: "none" }}>
          <Hbutton label="Login" />
        </Link>

        <Link to="/signup" style={{ textDecoration: "none" }}>
          <Hbutton label="SignUp" filled />
        </Link>
      </div>
    </div>
  );
}

export default Footer;
