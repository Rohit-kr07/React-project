import React from "react";
import { Link } from "react-router-dom";
function Leftbox() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: "35px",
      }}
    >
      <h1 style={{ marginBottom: "5px" }}>Launch your Web Tech</h1>
      <h1 style={{ marginTop: "0", marginBottom: "15px" }}>
        practice site in minutes
      </h1>
      <div style={{ marginTop: "5px" }}>
        <p style={{ margin: 0 }}>
          A clean, modern starter template with Login,Signup
        </p>
        <p style={{ margin: 0 }}>
          Dashboard , Profile and Logout pages using only HTML/CSS
        </p>
        <p style={{ margin: 0 }}>
          JS and browser localStorage,Perfect for learning and
        </p>
        <p style={{ margin: 0 }}>practicing web development fundamentals.</p>
      </div>

      <div style={{ marginTop: "20px" }}>
       <Link to="/signup">
        <button
          style={{
            border: "1px solid #4ECDC4",
            marginRight: "10px",
            padding: " 8px 16px",
            backgroundColor: "#4ECDC4",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button></Link>
        <Link to ="/login">
        <button
          style={{
            border: "1px solid #4ECDC4",
            padding: " 8px 16px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          I already have an account
        </button></Link>
      </div>
    </div>
  );
}
export default Leftbox;
