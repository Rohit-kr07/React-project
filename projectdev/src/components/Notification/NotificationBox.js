import React from "react";

function NotificationBox() {
  return (
    <div
      style={{
        width: "950px",
        height: "500px",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginTop: "20px",
        marginLeft: "20px",
        // border: "1px solid #4ECDC4",
        borderTop: "3px solid #4ECDC4",
       boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
        borderRadius: "30px",
        padding: "20px",
        marginBottom: "10px",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p
          style={{
            margin: 0,
            fontWeight: 700,
            fontSize: "18px",
            fontStyle: "bold",
          }}
        >
          Notifications
        </p>
        <p
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: "15px",
            fontStyle: "semibold",
          }}
        >
          🔔 Notification Preferences
        </p>
        <p
          style={{
            margin: 0,
            fontWeight: 400,
            fontSize: "16px",
            fontStyle: "regular",
          }}
        >
          Manage how and when you receive notifications about your account
          activity.
        </p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          marginTop: "20px",
          gap: "20px",
        }}
      >
        <div
          style={{
            height: "120px",
            width: "400px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            padding: "15px 20px",
            boxSizing: "border-box",
            gap: "3px",
          }}
        >
          <p style={{ margin: 0 }}>✉️</p>
          <p
            style={{
              margin: 0,
              fontWeight: 500,
              fontSize: "16px",
              fontStyle: "medium",
            }}
          >
            Email Notifications
          </p>
          <p
            style={{
              margin: 0,
              fontWeight: 400,
              fontSize: "14px",
              fontStyle: "regular",
            }}
          >
            Receive important updates via email
          </p>
          <p
            style={{
              margin: 0,
              fontWeight: 400,
              fontSize: "14px",
              fontStyle: "regular",
            }}
          >
            <input
              type="checkbox"
              style={{
                marginRight: "8px",
              }}
            />
            Enable email notifications
          </p>
        </div>
        <div
          style={{
            height: "120px",
            width: "400px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            backgroundColor: "#F1F3F4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            padding: "15px 20px",
            boxSizing: "border-box",
            gap: "3px",
          }}
        >
          <p style={{ margin: 0 }}>✉️</p>
          <p
            style={{
              fontWeight: 500,
              fontSize: "16px",
              fontStyle: "medium",
              margin: 0,
            }}
          >
            Security Alerts
          </p>
          <p
            style={{
              margin: 0,
              fontWeight: 400,
              fontSize: "14px",
              fontStyle: "regular",
            }}
          >
            Get notified about security changes
          </p>
          <p
            style={{
              margin: 0,
              fontWeight: 400,
              fontSize: "14px",
              fontStyle: "regular",
            }}
          >
            <input
              type="checkbox"
              style={{
                marginRight: "8px",
              }}
            ></input>
            Enable security alerts
          </p>
        </div>
      </div>

      <p
        style={{
          textAlign: "left",
          fontWeight: 600,
          fontSize: "16px",
          fontStyle: "semibold",
        }}
      >
        🧾Recent Activity
      </p>
      <div
        style={{
          height: "130px",
          width: "822px",
          border: "1px solid #4ECDC4",
          borderRadius: "15px",
          backgroundColor: "#F1F3F4",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          padding: "15px 20px",
          boxSizing: "border-box",
          gap: "3px",
        }}
      >
        <input
          type="checkbox"
          style={{
            marginRight: "15px",
          }}
        />
        <p
          style={{
            margin: 0,
            fontWeight: 500,
            fontSize: "16px",
            fontStyle: "medium",
          }}
        >
          Profile Updated
        </p>
        <p
          style={{
            margin: 0,
            fontWeight: 400,
            fontSize: "14px",
            fontStyle: "regular",
          }}
        >
          Your profile information was successfully Updated
        </p>
        <p
          style={{
            margin: 0,
            fontWeight: 400,
            fontSize: "14px",
            fontStyle: "regular",
          }}
        >
          Today
        </p>
      </div>
    </div>
  );
}
export default NotificationBox;
