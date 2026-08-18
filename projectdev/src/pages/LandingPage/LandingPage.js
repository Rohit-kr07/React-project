import React from "react";
import Header from "../../components/LandingPage/Header";
import Leftbox from "../../components/LandingPage/Leftbox";
import Rightbox from "../../components/LandingPage/Right";
import About from "../../components/LandingPage/About";
import Service from "../../components/LandingPage/Service";
import Footer from "../../components/LandingPage/Footer";

function LandingPage() {
  return (
    <div>
      <Header />
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          marginTop: "100px",
        }}
      >
        <Leftbox />
        <Rightbox />
      </div>

      <div id="about">
        <About />
      </div>
      <div id="service">
        <Service />
      </div>
      <Footer />
    </div>
  );
}

export default LandingPage;
