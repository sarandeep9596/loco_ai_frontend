import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import CompetitiveAnalysis from "./components/CompetitiveAnalysis";
import Whiteboarding from "./components/whiteboarding";
import Research from "./components/research";
import Interview from "./components/Interview";
import Comingsoon from "./components/Comingsoon";
import Upload from "./components/upload";
import Login from "./components/Registeration/Login";
import SignUp from "./components/Registeration/SignUp";
import OTPverf from "./components/Registeration/OTPverf";
import Otpverification from "./components/Navbar/Otpverification";
import ProfilePage from "./components/Navbar/ProfilePage.jsx";
import AvatarSelection from "./components/Registeration/Avatar";
import Changeemail from "./components/Navbar/Changeemail.jsx";
import RegisterBtn from "./components/RegisterBtn.jsx";
const App = () => {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/competitive-analysis" element={<CompetitiveAnalysis />} />
        <Route path="/whiteboarding" element={<Whiteboarding />} />
        <Route path="/research" element={<Research />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/comingsoon" element={<Comingsoon />} />
        <Route path="/uploadandreview" element={<Upload />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route parh="/registerBtn" element={<RegisterBtn />} />
        <Route path="/otp-verify" element={<OTPverf />} />
        <Route path="/otpverification" element={<Otpverification />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/avatar-section" element={<AvatarSelection />} />
        <Route path="/change-email" element={<Changeemail />} />
      </Routes>
    </div>
  );
};

export default App;
