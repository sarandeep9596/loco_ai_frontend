// OtpVerification.js
import React, { useRef, useState } from "react";
import "./Otpverification.css"; // Use existing styles + OTP styles
import { useEffect } from "react";

const OtpVerification = ({ onBackToSignin, email, onChangeEmail }) => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, ""); // Only digits
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (index < 5) {
      inputsRef.current[index + 1].focus(); // Move to next input
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputsRef.current[index - 1].focus();
      }
    }
  };

const [timer, setTimer] = useState(60);
const [resendEnabled, setResendEnabled] = useState(false);

// Countdown Effect
useEffect(() => {
  if (timer > 0) {
    const countdown = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(countdown);
  } else {
    setResendEnabled(true);
  }
}, [timer]);

const handleResendOtp = () => {
  console.log("Resending OTP...");
  setTimer(60);
  setResendEnabled(false);
  
};
const handleVerify = () => {
  const otpCode = otp.join("");
  console.log("Verifying OTP:", otpCode);

  setShowUserSettings(true); // Show next screen instead of onBackToSignin
};
  return (

    <div className="signup-wrapper-otp">
      <div className="signup-box-otp">
        <div className="signup-header-otp">
        <div className="signup-svg-outer-otp">
        <div className="signup-svg-border-otp">
     <img src="./SignIn.svg" alt="Welcome Icon" className="signup-icon-otp" />        </div>
      </div>
          <h2>OTP verification</h2>
          <p>Please enter the 6 digit verification code we have sent to your email,  </p>

<div className="otp-email-change">
  <span className="otp-email">{email}</span>

</div>
        </div>

      <div className="otp-box-container-otp">
  <div className="otp-group-otp">
    {otp.map((digit, index) => (
      <React.Fragment key={index}>
        {index === 3 && <span className="dash-otp">-</span>}
        <input
  type="text"
  maxLength="1"
  value={digit}
  ref={(el) => (inputsRef.current[index] = el)}
  onChange={(e) => handleChange(e, index)}
  onKeyDown={(e) => handleKeyDown(e, index)}
  className={`otp-box-otp ${
    index === 0 ? "first" :
    index === 1 ? "second" :
    index === 2 ? "third" :
    index === 3 ? "fourth" :
    index === 4 ? "fifth" :
    "last"
  }`}
/>

      </React.Fragment>
    ))}
  </div>
</div>

        <button className="generate-btn-otp" onClick={handleVerify}>
          Submit
        </button>
<div className="signin-link-container-otp">
  {resendEnabled ? (
    <button className="resend-btn-otp" onClick={handleResendOtp}>
      Didn't receive the OTP? Resend OTP
    </button>
  ) : (
    <p className="resend-timer-text-otp">
      Didn't receive the OTP? Request a new code in (00:{timer < 10 ? `0${timer}` : timer})
    </p>
  )}
</div>
      </div>
    </div>
  );
};

export default OtpVerification;
