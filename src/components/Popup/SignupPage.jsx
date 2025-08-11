import React, { useState } from "react";
import "./SignupPage.css"; 
import OtpVerification from "./Otpverification";
import SigninPage from "./SigninPage";

const SignupPage = ({ onBackToChat }) => {
  const [showSignin, setShowSignin] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const handleBackToSignin = () => {
  setShowOtp(false);       // 👈 hides OTP page
  setShowSignin(true);     // 👈 shows Signin page
};

  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerateAccount = () => {
    console.log("Form submitted:", form);
      setShowOtp(true);
  };
  // Password Suggestions
  const hasUpperLower = /(?=.*[a-z])(?=.*[A-Z])/.test(form.password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(form.password);
  const hasNumber = /\d/.test(form.password);
if (showSignin) return <SigninPage onBackToSignup={() => setShowSignin(false)} />;
if (showOtp) return <OtpVerification
  onBackToSignin={handleBackToSignin}
  email={form.email} // Assuming you have form state with email
  onChangeEmail={() => setShowOtp(false)} // To show signup again
/>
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
     <img src="./SignIn.svg" alt="Welcome Icon" className="signup-icon" />        </div>
      </div>
   
        <h2>Welcome Onboard!</h2>
        <p>Your journey starts here—let’s build something CRAZY!</p>
        </div>
        <div className="signup-form">
        <div className="form-fields">
        <div className="form-name">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
          />
          </div>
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
                 {form.password.length > 0 && (
                <ul className="password-suggestions">
                  <li className={hasUpperLower ? "valid" : ""}>
                     Mix of uppercase and lowercase letters
                  </li>
                  <li className={hasSpecial ? "valid" : ""}>
                     Contains at least one special character
                  </li>
                  <li className={hasNumber ? "valid" : ""}>
                     Contains at least one number
                  </li>
                </ul>
              )}
          </div>
        </div>
          <button className="generate-btn" onClick={handleGenerateAccount}>
            Generate OTP
          </button>
        </div>
        <div className="lines">
        <div className="line1"></div>
        <div className="line2"></div>
        </div>
        <div className="signin-link-container">
        <p>
          Already have an account ?  </p>
<button onClick={() => setShowSignin(true)} className="signin-btn">Sign in</button> 
       </div>
      </div>
    </div>
    
  );
};

export default SignupPage;
