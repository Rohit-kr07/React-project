import React from "react";
import Sbutton from "./SidebarButton";
import { Link } from "react-router-dom";
const Sidebar = () => {
  return (
    <div
      style={{
        display: "flex",
        width: "270px",
        height: "100vh",
        boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
         backgroundColor: "#FBFBFF",
        flexDirection: "column",
        justifyContent: "space-between",
        
      }}
    >
      <div>
        <div style={{ display: "flex", flexDirection: "row" }}>
          <div
            style={{
              display: "flex",
              marginTop: "18px",
              marginLeft: "20px",
              width: "50px",
              height: "50px",
              border: "1px solid black",
              borderRadius: "15px",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#0A2463",
              color: "white",
            }}
          >
            <h2 style={{ margin: 0 }}>DU</h2>
          </div>

          <div
            style={{
              marginLeft: "8px",
              marginTop: "6px",
            }}
          >
            <p style={{ marginBottom: "5px", fontWeight: "700" }}>Demo User</p>
            <p style={{ marginTop: "0px" }}>demo@webtech.practice</p>
          </div>
        </div>

        <hr
          style={{
            width: "269px",
            border: "1px solid #4ECDC4",
            marginTop: "8px",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            paddingLeft: "12px",
          }}
        >
          <p
            style={{ color: "black", fontWeight: "600", marginBottom: "10px",fontSize:'16px' }}
          >
            DASHBOARD
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Link to ="/overview" style={{textDecoration:"none"}}><Sbutton btn="Overview" /></Link>
            <Link to ="/profile-setting" style={{textDecoration:"none"}}><Sbutton btn="Profile Setting" /></Link>
            <Link to ="/security" style={{textDecoration:"none"}}><Sbutton btn="Security" /></Link>
           <Link to ="/notification" style={{textDecoration:"none"}}><Sbutton btn="Notification" /></Link> 
          </div>

          <p
            style={{
              color: "black",
              fontWeight: "600",
              marginTop: "20px",
              marginBottom: "10px",
              fontSize:'16px',
            }}
          >
            QUICK ACTION
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Link to ="/help-support" style={{textDecoration:"none"}}><Sbutton btn="Help & Support" /></Link>
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          paddingLeft: "12px",
          marginBottom: "20px",
        }}
      >
        <p style={{ color: "black", fontWeight: "600", marginBottom: "10px",fontSize:'16px'  }}>
          ACCOUNT
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          
          }}
        >
          <Link to ="/login" style={{textDecoration:"none"}}><Sbutton btn="Sign out" /></Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
