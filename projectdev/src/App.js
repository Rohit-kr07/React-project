import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage"; 
import LoginPage from "./pages/Login/Login";
import SignupPage from "./pages/Signup/Signup";
import Overview from "./pages/Overview/Overview";
import Notification from "./pages/Notification/Notification";
import HelpSupport from "./pages/Help&Support/Help&Support";
import ProfileSetting from "./pages/ProfileSetting/ProfileSetting";
import Security from "./pages/Security/Security";

function App() {
  return (
    
    <Router>
        <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/overview" element={<Overview />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/help-support" element={<HelpSupport />} />
        <Route path="/profile-setting" element={<ProfileSetting />} />
        <Route path="/security" element={<Security />} />
      </Routes>
    </Router>
  );
}
export default App;
