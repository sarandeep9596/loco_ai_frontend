import React, { useEffect, useState } from "react";
import "./Loaderanimation.css";

const Loaderanimation = () => {
  const fullText = "Generating a perfect response for you . . . hold tight!";
  const [displayedText, setDisplayedText] = useState("");

 const chars = fullText.split("");
useEffect(() => {
  let index = 0;
  const interval = setInterval(() => {
    if (index >= chars.length) {
      clearInterval(interval);
      return;
    }
    setDisplayedText(fullText.slice(0, index + 1));
    index++;
  }, 30); // faster = smoother
  return () => clearInterval(interval);
}, []);
  return (
    <div className="svg-loader-container">
    <div className="loader-ring-wrapper">
      <img src="/loader-ring1.svg" className="rotating-ring" />
      <img src="/starring.svg" className="rotating-star" alt="Star" />
      </div>
      <p className="loader-text">{displayedText}</p>
    </div>
  );
};

export default Loaderanimation;
