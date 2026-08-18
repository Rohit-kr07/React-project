function About() {
  function InfoBox({ text }) {
  return (
    <div
      style={{
        height: "50px",
        width: "700px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        margin: "auto",
        borderRadius: "10px",
        top: "50%",
        border: "1px solid #4ecdc4",
        cursor: "pointer",
      }}
    >
      <p>{text}</p>
    </div>
  );
}

  return (
    <div style={{ marginTop: "60px", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        About This Project
      </h1>
      <div style={{ margin: "20px", lineHeight: "0", textAlign: "center" }}>
        <p>
          This comprehensive template is designed for students and developers to
          practice modern
        </p>
        <p>
          web fundamentals—responsive layouts, accessible forms, client-side
          state management, and
        </p>
        <p>
          component architecture—without any frameworks or complex build
          processes.
        </p>
      </div>
       <div style={{ marginTop: "40px", gap: "15px",paddingBottom: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
        <InfoBox text="Single-file pages you can open directly in any modern browser" />
      </div>
    </div>
  );
}
export default About;
