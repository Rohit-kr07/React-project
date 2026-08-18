import React from "react";

function Hbutton({ label, filled }) {
  return (
    <button
      style={{
        border: "1px solid #4ECDC4",
        color: "#fff",
        padding: "8px 16px",
        borderRadius: "5px",
        backgroundColor: filled ? "#4ECDC4" : "transparent",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

export default Hbutton;
