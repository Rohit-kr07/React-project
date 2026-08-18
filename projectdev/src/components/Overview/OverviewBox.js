import React from "react";
import {useNavigate} from "react-router-dom";
function OverBox() {
    const navigate = useNavigate();
  return (
    <div
      style={{
        width: "900px",
        height: "400px",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginTop: "35px",
        marginLeft: "20px",
        // border: "1px solid #4ECDC4",
        borderTop:"3px solid #4ECDC4",
        boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
        borderRadius: "30px",
        padding: "35px",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <p style={{ margin: 0, fontWeight: "bold" }}>Welcome back, Demo user</p>
        <p style={{ marginTop: "10px" }}>
          Manage your profile setting and account preferences. Your data is
          securely stored in browser's localStorage.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          marginTop: "20px",
          marginLeft: "4px",
          justifyContent: "flex-start",
          alignContent: "flex-start",
        }}
      >
        <div
          style={{
            width: "200px",
            height: "130px",
            border: "1px solid #4ecdc4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500, paddingLeft: "15px" }}>
            Theme
          </p>
          <p style={{ fontSize: "12px", paddingLeft: "15px" }}>
            Dark/Light mode persisted
            <br />
            across all pages
          </p>
          <hr
            style={{
              width: "160px",
              border: "3px Solid #0A2463",
              borderRadius: "10px",
            }}
          />
        </div>
        <div
          style={{
            width: "200px",
            height: "130px",
            border: "1px solid #4ecdc4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500, paddingLeft: "15px" }}>
            Authentication
          </p>
          <p style={{ fontSize: "12px", paddingLeft: "15px" }}>
            Secure session stored in <br /> browser storage
          </p>
          <hr
            style={{
              width: "160px",
              border: "3px solid #0A2463",

              borderRadius: "10px",
            }}
          />
        </div>
        <div
          style={{
            width: "200px",
            height: "130px",
            border: "1px solid #4ecdc4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500, paddingLeft: "15px" }}>
            Profile
          </p>
          <p style={{ fontSize: "12px", paddingLeft: "15px" }}>
            20% Profile completed ( 1/5 <br />
            fields)
          </p>
          <hr
            style={{
              width: "160px",
              border: "3px solid #0A2463",

              borderRadius: "10px",
            }}
          />
        </div>
        <div
          style={{
            width: "200px",
            height: "130px",
            border: "1px solid #4ecdc4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500, paddingLeft: "15px" }}>
            Security
          </p>
          <p style={{ fontSize: "12px", paddingLeft: "15px" }}>
            Password protection and <br /> account security
          </p>
          <hr
            style={{
              width: "160px",
              border: "3px solid #0A2463",

              borderRadius: "10px",
            }}
          />
        </div>
      </div>
      <h4>Quick Actions</h4>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          
          
        }}
      >
        <div  onClick={() => navigate("/profile-setting")}
          style={{
            width: "420px",
            height: "100px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
              courser:"pointer",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500 ,textAlign:"center",marginBottom:"4px"}}>Edit Profile</p>
          <p style={{ fontSize: "12px", fontWeight: 400 ,textAlign:"center",marginTop:0}}>
            Update your personal information
          </p>
        </div>
        <div onClick={() => navigate("/security")}
          style={{
            width: "420px",
            height: "100px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
            courser:"pointer",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: 500,textAlign:"center",marginBottom:"4px"}}>Change Password</p>
          <p style={{ fontSize: "12px", fontWeight: 400 ,textAlign:"center" ,marginTop:0}}>
            Update your Account security
          </p>
        </div>
      </div>
    </div>
  );
}

export default OverBox;
