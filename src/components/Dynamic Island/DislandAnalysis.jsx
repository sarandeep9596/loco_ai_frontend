import React, { useState, useRef } from "react";
import "./Disland.css";

const DislandAnalysis = () => {
  const [isAtUnionCenter, setIsAtUnionCenter] = useState(false);
  const [isAtRectangleCenter, setIsAtRectangleCenter] = useState(false);
  const timeoutRef = useRef();
  const handleMouseEnter = () => {
    setIsAtUnionCenter(true);
    setIsAtRectangleCenter(false);
    // Wait for the union center transition (0.55s) + pause (0.5s)
    timeoutRef.current = setTimeout(() => {
      setIsAtRectangleCenter(true);
    }, 1050);
  };
  const handleMouseLeave = () => {
    setIsAtUnionCenter(false);
    setIsAtRectangleCenter(false);
    clearTimeout(timeoutRef.current);
  };
    const handleWhiteboardingClick = () => {
    window.location.href = '/whiteboarding';
  };
  const handleresearchClick = () => {
    window.location.href = '/research';
  };
  const handleinterviewClick = () => {
    window.location.href = '/interview';
  };
  const handleuploadandreviewClick = () => {
    window.location.href = '/uploadandreview';
  };
  const handlecomingsoonClick = () => {
    window.location.href = '/comingsoon';
  };
  const handledatainsightsClick = () => {
    window.location.href = '/datainsights';
  };
  return (
    <div
      className="dynamic-island"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src="./navbar-union.svg" alt="" className="di-union" />
      <div className="textdivs">Competitive Analysis</div>
      <div className="di-hover-rectangle">
        <img src="./navbar-scale.svg" alt="||||" className="di-scale" />
           <div className="textdiv">Competitive Analysis</div>
      </div>
      <div
        className={
          "di-movable-sec" +
          (isAtRectangleCenter
            ? " at-rectangle-center"
            : isAtUnionCenter
            ? " at-union-center"
            : "")
        }
      >
        <div className={"di-hover-circle"+(isAtRectangleCenter ? "at-union-center" : "")}></div>
        <div className="di-mov-btn-cnt">
          <button className="di-movable-buttons">
          <img src="/compatitive-white.svg"/>
          </button>
        </div>
        
         
        <div className="di-mov-btn-cnt2 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handleresearchClick}
            style={{ cursor: 'pointer' }}>
          <img src="/research.svg"/>
          <div className="icon-text">Research</div>
          </button>
        </div>
        <div className="di-mov-btn-cnt3 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handleuploadandreviewClick}
            style={{ cursor: 'pointer' }}>
          <img src="/uploade.svg"/></button>
          <div className="icon-text">Upload & Review</div>
        </div>
        <div className="di-mov-btn-cnt4 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handledatainsightsClick}
            style={{ cursor: 'pointer' }}>
          <img src="/dataanalytics.svg"/></button>
          <div className="icon-text">Data Insight</div>
        </div>
        <div className="di-mov-btn-cnt5 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handleinterviewClick}
            style={{ cursor: 'pointer' }}>
          <img src="/bussiness.svg"/></button>
          <div className="icon-text">Interview</div>
        </div>
        <div className="di-mov-btn-cnt6 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handleWhiteboardingClick}
            style={{ cursor: 'pointer' }}>
          <img src="whiteboarding.svg" alt="Whiteboarding"/></button>
          <div className="icon-text">whiteboarding</div>
        </div>
        <div className="di-mov-btn-cnt7 di-mov-btn-cn">
          <button className="di-movable-button" onClick={handlecomingsoonClick}
            style={{ cursor: 'pointer' }}>
          <img src="/comming-soon.svg"/></button>
          <div className="icon-text">Coming soon</div>
        </div>

         <div className="di-mov-btn">
          <button className="di-mov-button" >
          <div className="white-rectangle"></div>
          </button>
        </div>
      </div>
   

    </div>
    
  );
};
export default DislandAnalysis;