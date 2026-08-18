import React from "react";

function SecurityBox() {
  function clearForm() {
    document.getElementById("myform").reset();
  }
  function updateForm() {
    let msg = document.getElementById("message");

    let current = document.getElementById("cpass").value.trim();
    let newpass = document.getElementById("npass").value.trim();
    let repass = document.getElementById("repass").value.trim();

    if (!current || !newpass || !repass) {
      msg.textContent = "Please fill all fields!";
      msg.style.display = "inline";
      msg.style.color = "red";

      setTimeout(() => {
        msg.style.display = "none";
      }, 2000);
      return;
    }

    if (newpass !== repass) {
      msg.textContent = "New passwords do not match!";
      msg.style.display = "inline";
      msg.style.color = "red";

      setTimeout(() => {
        msg.style.display = "none";
      }, 2000);
      return;
    }

    msg.textContent = "Saved changes successfully";
    msg.style.display = "inline";
    msg.style.color = "green";

    setTimeout(() => {
      msg.style.display = "none";
    }, 2000);
  }
  return (
    <form
      id="myform"
      style={{
        width: "900px",
        height: "450px",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        marginTop: "5px",
        marginLeft: "20px",
        // border: "1px solid #4ECDC4",
        borderTop: "3px solid #4ECDC4",
        boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
        borderRadius: "30px",
        padding: "30px",
        flexDirection: "column",
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          alignItems: "flex-start",
          width: "100%",
          margin: 0,
        }}
      >
        <p
          style={{
            margin: 0,
            fontStyle: "bold",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          Security Setting
        </p>
        <p
          style={{
            margin: 0,
            fontStyle: "semibold",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Security Setting
        </p>
        <p
          style={{
            margin: 0,
            fontStyle: "regular",
            fontSize: "16px",
            fontWeight: 400,
          }}
        >
          Keep your account secure by using a strong password and changing it
          regularly.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontWeight: 500, fontSize: "14px", fontStyle: "semibold" }}
          >
            Current Password <br />
            <input
              id="cpass"
              type="password"
              placeholder="Enter Current Password"
              style={{
                height: "40px",
                width: "435px",
                backgroundColor: "#F1F3F4",
                border: "none",
                borderRadius: "15px",
                textAlign: "left",
                paddingLeft: "15px",
                boxSizing: "border-box",
              }}
            />
          </label>
        </div>
        <div>
          <label
            style={{ fontWeight: 500, fontSize: "14px", fontStyle: "semibold" }}
          >
            New Password
            <input
              id="npass"
              type="password"
              placeholder="Minimum 6 characters"
              style={{
                height: "40px",
                width: "435px",
                backgroundColor: "#F1F3F4",
                border: "none",
                borderRadius: "15px",
                textAlign: "left",
                paddingLeft: "15px",
                boxSizing: "border-box",
              }}
            />
          </label>
        </div>
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", marginTop: "20px" }}
      >
        <label
          style={{ fontWeight: 500, fontSize: "14px", fontStyle: "semibold" }}
        >
          Current New Password
          <input
            id="repass"
            type="password"
            placeholder="Re-enter new Password"
            style={{
              height: "40px",
              width: "890px",
              backgroundColor: "#F1F3F4",
              border: "none",
              borderRadius: "15px",
              paddingLeft: "15px",
              boxSizing: "border-box",
            }}
          />
        </label>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          gap: "20px",
          paddingRight: "18px",
          alignItems: "center",
        }}
      >
        <div style={{ minWidth: "250px" }}>
          <span
            id="message"
            style={{ display: "none", fontWeight: "bold" }}
          ></span>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <button
            type="button"
            onClick={clearForm}
            style={{
              marginTop: "20px",
              width: "100px",
              height: "50px",
              border: "1px solid #4ECDC4",
              borderRadius: "15px",
              color: "black",
              cursor: "pointer",
            }}
          >
            Clear
          </button>
          <button
            type="button"
            onClick={updateForm}
            style={{
              marginTop: "20px",
              width: "200px",
              height: "50px",
              backgroundColor: "#4ECDC4",
              border: "none",
              borderRadius: "15px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Update Password
          </button>
        </div>
      </div>
      <hr
        style={{
          width: "100%",
          marginTop: "20px",
          border: "1px solid rgba(78, 205, 196, 0.5)",
        }}
      />
      <p
        style={{
          textAlign: "left",
          width: "100%",
          fontWeight: 600,
          fontSize: "16px",
          fontStyle: "semi-bold",
          marginTop: "10px",
        }}
      >
        Security Information
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "10px",
          alignItems: "flex-start",
          width: "100%",
          margin: 0,
        }}
      >
        <div
          style={{
            height: "100px",
            width: "300px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "10px",
            paddingLeft: "20px",
          }}
        >
          <p style={{ margin: "0" }}>🗓️</p>
          <p style={{ fontWeight: 700, fontStyle: "bold", fontSize: "16px" }}>
            Account Created
          </p>
          <p
            style={{
              fontWeight: 400,
              fontStyle: "regular",
              fontSize: "12px",
              margin: "0",
            }}
          >
            8/31/2025
          </p>
        </div>
        <div
          style={{
            height: "100px",
            width: "300px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "10px",
            paddingLeft: "20px",
          }}
        >
          <p style={{ margin: "0" }}>🗓️</p>
          <p style={{ fontWeight: 700, fontStyle: "bold", fontSize: "16px" }}>
            Last Update
          </p>
          <p
            style={{
              fontWeight: 400,
              fontStyle: "regular",
              fontSize: "12px",
              margin: "0",
            }}
          >
            Never Updated
          </p>
        </div>
        <div
          style={{
            height: "100px",
            width: "300px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "10px",
            paddingLeft: "20px",
          }}
        >
          <p style={{ margin: "0" }}>🗓️</p>
          <p style={{ fontWeight: 700, fontStyle: "bold", fontSize: "16px" }}>
            Session
          </p>
          <p
            style={{
              fontWeight: 400,
              fontStyle: "regular",
              fontSize: "12px",
              margin: "0",
            }}
          >
            Current browser session active
          </p>
        </div>
      </div>
    </form>
  );
}
export default SecurityBox;
