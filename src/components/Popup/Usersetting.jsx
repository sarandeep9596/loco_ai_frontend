// UserSettings.js
import React, { useState }  from "react";
import "./Usersetting.css"; 
const UserSettings = ({ userEmail }) => {
 const [showSecondSet, setShowSecondSet] = useState(false);
 const [showSecondSetvibe, setShowSecondSetvibe] = useState(false);
const [selectedCategory, setSelectedCategory] = useState(null);

  const firstSetAvatars = [
    "./avatar1.svg",
    "./avatar2.svg",
    "./avatar3.svg",
    "./avatar4.svg",
    "./avatar5.svg"
  ];

  const secondSetAvatars = [
    "./avatar6.svg",
    "./avatar7.svg",
    "./avatar8.svg",
    "./avatar9.svg",
    "./avatar10.svg"
  ];

  const handleSecondDotClick = () => {
    setShowSecondSet(true);
  };

  const handleFirstDotClick = () => {
    setShowSecondSet(false);
  };

  
  const firstSetAvatarsvibe = [
    "./avatarvibe1.svg",
    "./avatarvibe2.svg",
    "./avatarvibe3.svg",
    "./avatarvibe4.svg",
    "./avatarvibe5.svg"
  ];

  const secondSetAvatarsvibe = [
    "./avatarvibe6.svg",
    "./avatarvibe7.svg",
    "./avatarvibe8.svg",
    "./avatarvibe9.svg",
    "./avatarvibe10.svg"
  ];

  const handleSecondDotvibeClick = () => {
    setShowSecondSetvibe(true);
  };

  const handleFirstDotvibeClick = () => {
    setShowSecondSetvibe(false);
  };

  return (
       <div className="signup-wrapper-avatar">
      <div className="signup-box-avatar">
      <div className="modal-header-grid">
        <div className="grid-highlight-rect1"></div>
        <div className="grid-highlight-rect2"></div>
      </div>
     <div className="signup-header-avatar">
        <h2>Set your style!</h2>
        <p>Pick an avatar that represents you and get ready to dive in!</p>
        </div>
    <div className="user-profile">
      <div className="user-avatar">
        <div className="avatar-change">
            <img src="./avatar-camera.svg" alt="Avatar" className="avatar-image" />
        </div>
      </div>
    </div>

    <div className="category">
  <div
    className={`category-selection ${selectedCategory === "MALE" ? "active" : ""}`}
    onClick={() => setSelectedCategory("MALE")}
  >
    <p>MALE</p>
  </div>
  <div
    className={`category-selection ${selectedCategory === "FEMALE" ? "active" : ""}`}
    onClick={() => setSelectedCategory("FEMALE")}
  >
    <p>FEMALE</p>
  </div>
</div>

    <div className="avatar-selection">
    <div className="avatar-selection-header">
    <div className="avatar-options">
    {(showSecondSet ? secondSetAvatars : firstSetAvatars).map((src, idx) => (
                <img key={idx} src={src} alt={`Avatar ${idx + 1}`} className="avatar-option" />
              ))}
    </div>
       <div className="more-avatar">
  <div
    className={`dot ${showSecondSet ? "" : "active"}`}
    onClick={handleFirstDotClick}
  />
  <div
    className={`dot ${showSecondSet ? "active" : ""}`}
    onClick={handleSecondDotClick}
  />
</div>

    </div>
    <div className="vibe-shift">
        <svg xmlns="http://www.w3.org/2000/svg" width="101" height="15" viewBox="0 0 101 15" fill="none">
  <path d="M82.1053 5.42275C82.8655 4.89914 82.0471 2.79795 80.0346 3.35966C78.877 3.68275 78.0941 4.27313 77.7568 5.42275C77.2781 7.05406 78.3553 8.83713 80.0346 9.13631C82.6734 9.60646 83.6874 8.42442 84.7972 7.27953C86.7537 5.26111 87.4582 4.0093 89.9739 2.53442C91.5163 1.63017 92.6445 1.18368 95.2436 1.75386C96.3734 2.0017 97.9355 2.78822 98.9709 5.26393C99.7552 7.13953 99.5921 8.77118 98.9709 10.2153C97.9619 12.5609 95.1507 13.31 95.1507 13.31C95.1507 13.31 91.8163 14.0214 90.481 12.6911C89.1457 11.3607 89.0315 10.4217 89.1457 9.13631C89.253 7.92833 90.0348 7.05275 91.2164 6.45429C92.3446 5.88285 93.7012 6.45429 93.7012 6.45429" stroke="#CCCCCC" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="77.8965" y1="7.53516" x2="0.753639" y2="7.53515" stroke="url(#paint0_linear_24509_144488)" stroke-width="1.5"/>
  <defs>
    <linearGradient id="paint0_linear_24509_144488" x1="77.8965" y1="6.28516" x2="0.753639" y2="6.28515" gradientUnits="userSpaceOnUse">
      <stop stop-color="#CCCCCC"/>
      <stop offset="1" stop-color="#CCCCCC" stop-opacity="0"/>
    </linearGradient>
  </defs>
</svg>
<p>Vibe Shift</p>
<svg xmlns="http://www.w3.org/2000/svg" width="101" height="15" viewBox="0 0 101 15" fill="none">
  <path d="M18.8947 5.42275C18.1345 4.89914 18.9529 2.79795 20.9654 3.35966C22.123 3.68275 22.9059 4.27313 23.2432 5.42275C23.7219 7.05406 22.6447 8.83713 20.9654 9.13631C18.3266 9.60646 17.3126 8.42442 16.2028 7.27953C14.2463 5.26111 13.5418 4.0093 11.0261 2.53442C9.48369 1.63017 8.35546 1.18368 5.75642 1.75386C4.62664 2.0017 3.0645 2.78822 2.02914 5.26393C1.24476 7.13953 1.40793 8.77118 2.02914 10.2153C3.0381 12.5609 5.84929 13.31 5.84929 13.31C5.84929 13.31 9.18374 14.0214 10.519 12.6911C11.8543 11.3607 11.9685 10.4217 11.8543 9.13631C11.747 7.92833 10.9652 7.05275 9.78363 6.45429C8.6554 5.88285 7.29878 6.45429 7.29878 6.45429" stroke="#CCCCCC" stroke-width="1.5" stroke-linecap="round"/>
  <line y1="-0.75" x2="77.1428" y2="-0.75" transform="matrix(1 -8.74227e-08 -8.74227e-08 -1 23.1035 6.78516)" stroke="url(#paint0_linear_24509_144492)" stroke-width="1.5"/>
  <defs>
    <linearGradient id="paint0_linear_24509_144492" x1="0" y1="0.5" x2="77.1428" y2="0.5" gradientUnits="userSpaceOnUse">
      <stop stop-color="#CCCCCC"/>
      <stop offset="1" stop-color="#CCCCCC" stop-opacity="0"/>
    </linearGradient>
  </defs>
</svg>
    </div>
    <div className="avatar-selection-header">
    <div className="avatar-options">
{(showSecondSetvibe ? secondSetAvatarsvibe : firstSetAvatarsvibe).map((src, idx) => (
                <img key={idx} src={src} alt={`Avatar ${idx + 1}`} className="avatar-option" />
              ))}
    </div>
     <div className="more-avatar">
  <div
    className={`dot ${showSecondSetvibe ? "" : "active"}`}
    onClick={handleFirstDotvibeClick}
  />
  <div
    className={`dot ${showSecondSetvibe ? "active" : ""}`}
    onClick={handleSecondDotvibeClick}
  />
</div>

    </div>
     </div>
    <div className="avatar-selection-button">
    <button className="set-button">All Set!</button>
    <button className="skip-button">Skip</button>
    </div>
   
    </div>
      </div>
  );
};

export default UserSettings;
