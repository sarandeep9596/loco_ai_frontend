import React, { useState } from "react";
import "./SignupPage.css"; // Reuse same styles

const SigninPage = ({ onBackToSignup }) => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignin = () => {
    console.log("Sign-in submitted:", form);
    // handle signin logic here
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
              <img src="./SignIn.svg" alt="Welcome Icon" className="signup-icon" />
            </div>
          </div>
          <h2>Hello Again!</h2>
          <p>Let’s pick up where you left off and create something CRAZY!</p>
        </div>

        <div className="signup-form">
          <div className="form-fields">
            <div className="form-email-password">
              <input
                type="email"
                name="email"
                className="email-input"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="password-input"
                  placeholder="Password"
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
              </div>
            </div>
          </div>
          <button className="generate-btn" onClick={handleSignin}>
            Login
          </button>
          <div className="forgot-password-container">
  <button
    className="forgot-password-btn"
    onClick={() => alert("Redirect to Forgot Password flow")}
  >
    Forgot Password?
  </button>
</div>


        </div>

        <div className="lines">
          <div className="line1"></div>
          <div className="line2"></div>
        </div>

        <div className="signin-link-container">
          <p>Don’t have an account?</p>
          <button onClick={onBackToSignup} className="signin-btn">Create one!</button>
        </div>
      </div>
    </div>
  );
};

export default SigninPage;
