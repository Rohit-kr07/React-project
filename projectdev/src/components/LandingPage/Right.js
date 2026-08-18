import React, { useState } from "react";

function Rightbox() {
  const [active, setActive] = useState(0);

  function Dot({ isActive, onClick }) {
    return (
      <span
        onClick={onClick}
        style={{
          height: "20px",
          width: "24px",
          backgroundColor: isActive ? "#4ECDC4" : "#F1F3F4",
          borderRadius: "50%",
          cursor: "pointer",
          display: "inline-block",
        }}
      />
    );
  }

  return (
    <div
      style={{
        border: "1px solid black",
        borderTop: "5px solid #0A2463",
        height: "280px",
        width: "550px",
        paddingBottom: "60px",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        borderRadius: "30px",
        position: "relative",
        gap: "10px",
      }}
    >
      <div style={{ display: active === 0 ? "block" : "none" }}>
        <h1 style={{ textAlign: "center", fontSize: "24px" }}>
          Complete Auth Flow
        </h1>
        <div style={{ textAlign: "center", margin: 0 }}>
          <p style={{ margin: 0 }}>Beautiful dark/light mode with smooth</p>
          <p style={{ margin: 0 }}>
            transitions, persisted across all pages and session.
          </p>
        </div>
      </div>
      <div style={{ display: active === 1 ? "block" : "none" }}>
        <h1 style={{ textAlign: "center", fontSize: "24px" }}>Jai Shree Ram</h1>
        <div style={{ textAlign: "center", margin: 0 }}>
          <p style={{ margin: 0 }}>Faith, strength and positivity</p>
          <p style={{ margin: 0 }}>in every step of life.</p>
        </div>
      </div>

      <div style={{ display: active === 2 ? "block" : "none" }}>
        <h1 style={{ textAlign: "center", fontSize: "24px" }}>Radhe Radhe</h1>
        <div style={{ textAlign: "center", margin: 0 }}>
          <p style={{ margin: 0 }}>Peaceful mind and pure devotion</p>
          <p style={{ margin: 0 }}>leads to true happiness.</p>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          width: "95%",
          display: "flex",
          justifyContent: "space-between",
          top: "50%",
        }}
      >
        <button
          onClick={() => setActive(active === 0 ? 2 : active - 1)}
          style={btnStyle}
        >
          &lt;
        </button>

        <button
          onClick={() => setActive(active === 2 ? 0 : active + 1)}
          style={btnStyle}
        >
          &gt;
        </button>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        {[0, 1, 2].map((i) => (
          <Dot key={i} isActive={active === i} onClick={() => setActive(i)} />
        ))}
      </div>
    </div>
  );
}

const btnStyle = {
  backgroundColor: "#4ECDC4",
  border: "none",
  height: "50px",
  width: "55px",
  borderRadius: "15px",
  cursor: "pointer",
  fontSize: "20px",
};

export default Rightbox;
