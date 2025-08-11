import React, { useState, useEffect } from "react";

import "./NavBar.css";
import RegisterBtn from "../RegisterBtn";
import Profilebar from "./Profilebar";
import DislandAnalysis from "../Dynamic Island/DislandAnalysis";
import Dislandboarding from "../Dynamic Island/Dislandboarding";
import Dislandinterview from "../Dynamic Island/Dislandinterview";
// import Dislandresearch from "../Dynamic Island/Dislandresearch";
// import Dislandcomingsoon from "../Dynamic Island/Dislandcomingsoon";
// import Dislandupload from "../Dynamic Island/Dislandupload";
// import Dislandinsights from "../Dynamic Island/Dislandinsights";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
    const location = useLocation();
  const [isAvatarSelected, setIsAvatarSelected] = useState(false);

  useEffect(() => {
    const selected = localStorage.getItem("avatarSelected") === "true";
    setIsAvatarSelected(selected);
  }, [location.pathname]); // recheck on route change

  const renderDisland = () => {
    const path = location.pathname;

    if (path === "") return <Dynamic-island-l />;
    else if (path === "/competitive-analysis") return <DislandAnalysis />;
    else if (path === "/interview") return <Dislandinterview/>;
    else if (path === "/research") return <Dislandresearch/>;
    else if (path === "/whiteboarding") return <Dislandboarding />;
    // else if (path === "/comingsoon") return <Dislandcomingsoon />;
    // else if (path === "/uploadandreview") return <Dislandupload />;
    // else if (path === "/datainsights") return <Dislandinsights />;
    else return null; 
  };
  return (
    <nav className="nav">
      <div className="act-nav">
        <Link to="/">
          <div className="nav__logo-container" style={{ cursor: "pointer" }}>
            <img
              src="./navbar-dd-logo.svg"
              alt="dd-logo"
              className="nav__logo"
            />
            <div className="nav__vertical-line"></div>
            <span className="nav__name">Loco-ai</span>
          </div>
        </Link>
        {renderDisland()}
        {isAvatarSelected ? (
  <Profilebar onSignOut={() => {
    localStorage.setItem("avatarSelected", "false");
    setIsAvatarSelected(false);
  }} />
) : (
  <RegisterBtn />
)}

      </div>
    </nav>
  );
};

export default NavBar;
