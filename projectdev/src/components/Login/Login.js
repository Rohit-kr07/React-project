import React from "react";
import { Link } from "react-router-dom";
const Login = () => {
  function handleSubmit(e) {
    e.preventDefault();
    const email = e.target.email.value;
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return;
    }
    const password = e.target.password.value;
    let pattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!pattern.test(password)) {
      alert(
        "Password must be at least 8 characters, include one uppercase letter, one number, and one special character."
      );
      return;
    }
    let savedUser = JSON.parse(localStorage.getItem("signupData"));

    if (!savedUser) {
      alert("No user found. Please Sign Up first ❌");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      alert("Login Successful");
      window.location.href = "/overview";
    } else {
      alert("Email or Password is Wrong ");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#F1F3F4",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form onSubmit={handleSubmit}
        style=
        {{
          background: "#FBFBFF",
          borderRadius: "16px",
          width: "380px",
          padding: "40px",
          borderTop: "3px solid #4ECDC4",
        }}
        >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "8px",
            color: "#222",
          }}
        >
          Welcome Back!
        </h2>
        <p
          style={{
            textAlign: "center",
            marginBottom: "28px",
            fontSize: "14px",
          }}
        >
          Sign in to continue your dashboard
        </p>
        <div style={{ marginBottom: "16px", fontWeight: "bold" }}>
          <label>Email Address:</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email address"
            style={{
              width: "95%",
              padding: "10px",
              borderRadius: "15px",
              border: "1px solid #4ECDC4",
              backgroundColor: "#F1F3F4",
              color: "black",
            }}
          />
        </div>
        <div
          style={{
            marginBottom: "8px",
            fontWeight: "bold",
            position: "relative",
          }}
        >
          <label>Password:</label>
          <input
            name="password"
            type="password"
            id="passwordInput"
            placeholder="Enter your password"
            style={{
              width: "95%",
              padding: "10px",
              borderRadius: "15px",
              border: "1px solid #4ECDC4",
              backgroundColor: "#F1F3F4",
            }}
          />
          <span
            onClick={() => {
              const input = document.getElementById("passwordInput");
              input.type = input.type === "password" ? "text" : "password";
            }}
            style={{
              position: "absolute",
              right: "10px",
              cursor: "pointer",
              fontSize: "18px",
              top: "50%",
            }}
          >
            👁️
          </span>
        </div>
        <p
          style={{
            fontSize: "16px",
            color: "black",
            marginTop: "4px",
            marginBottom: "20px",
          }}
        >
          Password must be at least 8 characters long
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "25px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <input type="checkbox" style={{ marginRight: "8px" }} />
            <label style={{ color: "black", fontSize: "14px" }}>
              Remember me for 30 days
            </label>
          </div>
          <span
            style={{
              color: "#4ECDC4",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            Forgot Password?
          </span>
        </div>
        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "#4ECDC4",
            color: "white",
            border: "none",
            borderRadius: "13px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
        <p
          style={{
            textAlign: "start",
            color: "black",
            marginTop: "20px",
            fontSize: "14px",
          }}
        >
          New to WebTech Practice?
          <Link to="/signup" style={{ textDecoration: "none" }}>
            <span
              style={{
                color: "#4ECDC4",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Create Account
            </span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
