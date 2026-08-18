import React from "react";

function ProfileBox() {
  function cancelForm() {
    document.getElementById("myform").reset();
  }
  function saveForm() {
    let msg = document.getElementById("message");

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
        alignItems: "flex-start",
        marginTop: "15px",
        marginLeft: "20px",
        // border: "1px solid #4ECDC4",
        borderTop: "3px solid #4ECDC4",
        boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
        borderRadius: "30px",
        padding: "35px",
        flexDirection: "column",
        overflowX: "hidden",
        scrollbarWidth: "thin",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          flexDirection: "column",
        }}
      >
        <p
          style={{
            fontStyle: "bold",
            fontSize: "20px",
            fontWeight: 700,
            margin: 0,
          }}
        >
          Profile Setting
        </p>
        <p
          style={{ fontStyle: "semi-bold", fontSize: "16px", fontWeight: 600 }}
        >
          Personal Information
        </p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Full Name
            <br />
            <input
              name="name"
              type="text"
              placeholder="Demo User"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Date OF Birth
            <br />
            <input
              type="date"
              placeholder="dd-mm-yyyy"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "20px",
          paddingTop: "20px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Email Address
            <br />
            <input
              type="email"
              placeholder="Demo@gmail.com"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Phone Number
            <br />
            <input
              type="number"
              placeholder="+91 9876543210"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
      </div>
      <p style={{ fontWeight: 500, fontStyle: "Medium", fontSize: "20px" }}>
        Address Information
      </p>
      <div style={{}}>
        <label
          style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
        >
          Street Address
          <br />
          <textarea
            type="address"
            placeholder="Enter Your Complete Address"
            style={{
              border: "none",
              backgroundColor: "#F1F3F4",
              height: "80px",
              width: "900px",
              borderRadius: "15px",
              paddingLeft: "15px",
              boxSizing: "border-box",
              paddingTop: "15px",
              resize: "none",
            }}
          />
        </label>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "20px",
          paddingTop: "20px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Country
            <br />
            <input
              type="text"
              placeholder="India"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            City
            <br />
            <input
              type="text"
              placeholder="Ranchi"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "20px",
          paddingTop: "20px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            Pin Code
            <br />
            <input
              type="number"
              placeholder="123456"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{ fontStyle: "medium", fontSize: "14px", fontWeight: 500 }}
          >
            GitHub Profile
            <br />
            <input
              type="link"
              placeholder="https://github.com/username"
              style={{
                height: "40px",
                width: "440px",
                borderRadius: "15px",
                paddingLeft: "15px",
                boxSizing: "border-box",
                backgroundColor: "#F1F3F4",
                border: "none",
              }}
            />
          </label>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          marginTop: "20px",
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
            onClick={cancelForm}
            style={{
              width: "160px",
              height: "45px",
              border: "1px solid #4ECDC4",
              borderRadius: "15px",
              color: "black",
              cursor: "pointer",
            }}
          >
            Cancel Changes
          </button>

          <button
            type="button"
            onClick={saveForm}
            style={{
              width: "160px",
              height: "45px",
              backgroundColor: "#4ECDC4",
              border: "none",
              borderRadius: "15px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </form>
  );
}
export default ProfileBox;
