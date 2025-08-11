import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profilebar.css";
const Profilebar = ({ onSignOut }) => {
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();
  const handleProfileClick = () => {
    setShowDetails(!showDetails);
  };
  const handlecustomprofile = () => {
    navigate("/profile"); 
  };
   const handleSignOut = () => {
    // Clear any authentication details
    localStorage.removeItem("authToken");

    // Call the parent callback
    if (onSignOut) onSignOut();

    // Navigate to home page
    navigate("/");
  };
  return (
    <div className="profile-wrapper">
      <div className="profile-container" onClick={handleProfileClick}>
        <div className="profile-avatar">
          <div className="profile-svg"></div>
        </div>
        <div className="profile-info">
          <p>Chaitanya</p>
          <p>@chaitu_9</p>
        </div>
      </div>

      {showDetails && (
        <div className="profile-details-container">
        <div className="profile-details">

        <div className="profile-info-con">
            <p className="profile-email">chaitanyasai@gmail.com</p>
         <div className="profile-rec">
              <img
                // src={profileImage}
                src="profile-img.svg"
                alt="profile"
                className="rec-profile-img"
              />
              <button className="ps-rec-edit">
                <img src="/ps-pencil.svg" alt="" />
              </button>
            </div>
          <p className="user-greet">Hi, G chaitanya!</p>
          <p className="user-name">@chaitanya_sai</p>
          <p className="user-desc">Creative and curious, always learning and growing. Love working with others and finding simple solutions to challenges. Ready to make an impact!</p>
          </div>

          <div className="profile-buttons">        
            <div className="ps-custom-button">
              <button className="custom-profile-btn" onClick={handlecustomprofile} >
                <p className="ps-custom-button-txt">Customize your Profile</p>
              </button>
            </div>
            
            <div className="fun-btn">
              <button className="invite-friend">
              <img src="Gift.svg"/>
                <span>Invite Friends</span>
              </button>
              <button className="sign-out-btn" onClick={handleSignOut}>
                <img src="SignOut.svg"/>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};

export default Profilebar;
