import React from "react";
import { Link } from "react-router-dom";
function Signup() {
  function handleSubmit(e) {
    e.preventDefault();

    const fname = e.target.fname.value;
    const lname = e.target.lname.value;

    const email = e.target.email.value;
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    const password = e.target.password.value;
    const cpassword = e.target.cpassword.value;
    let pattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!pattern.test(password)) {
      alert(
        "Password must be at least 8 characters long, include one uppercase letter, one number, and one special character."
      );
      return;
    }

    if (password !== cpassword) {
      alert("Passwords do not match");
      return;
    }

    const userData = { fname, lname, email, password, cpassword };

    localStorage.setItem("signupData", JSON.stringify(userData));

    alert("Data Saved Successfully");
    window.location.href = "/login";
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F1F3F4",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "400px",
          height: "500px",
          background: "#FBFBFF",
          borderTop: "4px solid #4ECDC4",
          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.12)",
          borderRadius: "30px",
          padding: "30px 35px ",
        }}
      >
        <div style={{ textAlign: "left", marginBottom: "15px" }}>
          <p
            style={{ fontWeight: "700", fontSize: "28px", marginBottom: "6px" }}
          >
            Create your account
          </p>
          <p style={{ margin: "0", color: "#666" }}>
            Signup to access the practice dashboard
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "row", gap: "15px" }}>
          <div>
            <label style={{ fontStyle: "16px", fontWeight: "700" }}>
              First Name:
            </label>
            <input
              name="fname"
              type="text"
              placeholder="Enter First Name"
              style={{
                width: "180px",
                height: "25px",
                padding: "10px",
                borderRadius: "15px",
                border: "1px solid #4ECDC4",
                backgroundColor: "#F1F3F4",
                color: "black",
              }}
            />
          </div>
          <div>
            <label style={{ fontStyle: "16px", fontWeight: "700" }}>
              Last Name:
            </label>
            <input
              name="lname"
              type="text"
              placeholder="Enter Last Name"
              style={{
                width: "180px",
                height: "25px",
                padding: "10px",
                borderRadius: "15px",
                border: "1px solid #4ECDC4",
                backgroundColor: "#F1F3F4",
                color: "black",
              }}
            />
          </div>
        </div>
        <div style={{ marginTop: "20px" }}>
          <label style={{ fontStyle: "16px", fontWeight: "700" }}>
            Email Address:{" "}
          </label>
          <br />
          <input
            name="email"
            type="email"
            placeholder="Enter your email address"
            style={{
              width: "395px",
              height: "25px",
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
            display: "flex",
            flexDirection: "row",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <div style={{ position: "relative" }}>
            <label style={{ fontStyle: "16px", fontWeight: "700" }}>
              Password:
            </label>
            <input
              name="password"
              id="passwordInput"
              type="password"
              placeholder="Enter your password "
              style={{
                width: "180px",
                height: "25px",
                padding: "10px",

                borderRadius: "15px",
                border: "1px solid #4ECDC4",
                backgroundColor: "#F1F3F4",
                color: "black",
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
              👀
            </span>
          </div>
          <div>
            <label style={{ fontStyle: "16px", fontWeight: "700" }}>
              Confirm Password:
            </label>
            <input
              name="cpassword"
              type="password"
              placeholder="Enter confirm password"
              style={{
                width: "180px",
                height: "25px",
                padding: "10px",
                borderRadius: "15px",
                border: "1px solid #4ECDC4",
                backgroundColor: "#F1F3F4",
                color: "black",
              }}
            />
          </div>
        </div>
        <p style={{ marginTop: "5px", fontSize: "14px" }}>
          Use at least 8 character,with letter & number
        </p>
        <input type="checkbox" style={{ marginTop: "0px" }} />
        <span style={{ fontSize: "14px", marginLeft: "8px" }}>
          I agree to the Terms
        </span>
        <div style={{ textAlign: "center", marginTop: "15px" }}>
          <button
            style={{
              width: "395px",
              height: "45px",
              backgroundColor: "#4ECDC4",
              borderRadius: "15px",
              color: "white",
              fontWeight: "700",
              fontSize: "16px",
              cursor: "pointer",
              border: "none",
            }}
          >
            Create Account
          </button>
        </div>

        <p style={{ margin: "5px", fontsize: "14px" }}>
          Already have account?
          <Link to="/login" style={{ textDecoration: "none" }}>
            <span style={{ fontsize: "14px", color: "#4ECDC4" }}>Signin</span>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
