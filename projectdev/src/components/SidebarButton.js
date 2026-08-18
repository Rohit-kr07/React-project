import React from "react";

function Sbutton({ btn }) {
  return (
    <button
      style={{
        display: "flex",
        width: "200px",
        height: "40px",
        cursor: "pointer",
        border: "1px solid #4ECDC4",
        backgroundColor: "#F1F3F4",
        borderRadius: "15px",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginBottom: "7px",
        paddingLeft: "15px",
        boxSizing: "border-box",
        paddingTop: "10px",
        borderLeft:"3px solid #4ECDC4"
         }}
    >
      {btn}
    </button>
  );
}

export default Sbutton;
