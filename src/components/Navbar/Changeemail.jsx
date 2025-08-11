import React, { useState } from "react";
import "./Changeemail.css"; // Reuse same styles
import { useNavigate } from "react-router-dom";
const Changeemail = ({ onClose, onVerify }) => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlecancel = () => {
      if (onClose) {
   onClose(); // This will trigger the parent to hide the Changeemail component
  }
   };
   const handleVerifyClick = () => {
  if (onVerify) {
    onVerify(); // Swap to OTP component
  }
};


  return (
    <div className="signup-wrapper">
      <div className="signup-box">
       <div className="modal-header-grid-signup">
        <div className="grid-highlight-rect1-signup"></div>
        <div className="grid-highlight-rect2-signup"></div>
      </div>
        <div className="signup-header">
          <div className="signup-svg-outer">
            <div className="signup-svg-border">
              <img src="./email.svg" alt="Welcome Icon" className="signup-icon" />
            </div>
          </div>
          <h2>Change Email</h2>
          <p>Enter your new email address below. We'll send a confirmation link to verify the change.</p>
        </div>
        <div className="signup-form">
          <div className="form-fields">
            <div className="form-email-password">
              <label className="email-label">Enter Account Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="password-input"
                  // placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                />      
                <span
                  className="toggle-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <img
                    src={showPassword ? "./eye-open.svg" : "./eye-closed.svg"}
                    alt="toggle visibility"
                  />
                </span>      
            <label className="email-label">Enter New Email</label>
              <input
                type="email"
                name="email"
                className="email-input"
                // placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>
  <div className="cancel-password-container">
  <button className="generate-btn" onClick={handlecancel}>
            Cancel
          </button>
  <button className="cancel-password-btn" onClick={handleVerifyClick}>
    Verify
  </button>
</div>
        </div>
      </div>
    </div> 
  );
};

export default Changeemail;
