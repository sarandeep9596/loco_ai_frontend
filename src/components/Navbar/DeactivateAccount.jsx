import React, { useState } from "react";
import "./DeactivateAccount.css"; 

const DeactivateAccount = ({ onClose }) => {
  return (
<div className="signup-wrapper">
      <div className="signup-box">
       <div className="modal-header-grid-acc">
        <div className="grid-highlight-rect1-acc"></div>
        <div className="grid-highlight-rect2-acc"></div>
      </div>
        <div className="acc-header">
          <div className="acc-svg-outer">
            <div className="acc-svg-border">
              <img src="./trash.svg" alt="Welcome Icon" className="acc-icon" />
            </div>
          </div>
          <h2>Deactivate Account</h2>
          <p>We’re sorry to see you go. Deactivating your account will permanently erase your chats, profile, prompts, and responses.</p>
        </div>
        <div className="acc-form">
          <div className="form-fields">
            <div className="form-email-password">
              <label className="email-label">To confirm, type “deactivate my account” below:</label>
                <input
                  type="text"
                  name="password"
                  className="password-input"
                  // placeholder="Password"
                />           
            </div>
          </div>
  <div className="acc-cancel-password-container">
  <button className="acc-generate-btn" onClick={onClose}>
            Cancel
          </button>
  <button className="acc-cancel-password-btn">
    Deactivate
  </button>
</div>
        </div>
      </div>
    </div> 


  );
};

export default DeactivateAccount;
