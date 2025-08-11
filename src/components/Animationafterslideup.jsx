import { useEffect, useState } from "react";
import "./Animationafterslideup.css"; 


const Animationafterslideup = ({
  onComplete, // callback to parent when animation is done
  slideUp,
}) => {
  const [visibleCircles, setVisibleCircles] = useState([]);
  const [hidingCircles, setHidingCircles] = useState([]);
  const [starAnimationComplete, setStarAnimationComplete] = useState(false);
  const [circleAnimationComplete, setCircleAnimationComplete] = useState(false);
  const [visibleImages, setVisibleImages] = useState([]);
  const [currentText, setCurrentText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCreativityTextComplete, setIsCreativityTextComplete] = useState(false);
  const [wordCycle, setWordCycle] = useState(0);


  // Star animation
  useEffect(() => {
    const starAnimationTimeout = setTimeout(() => {
      setStarAnimationComplete(true);
    }, 2000);
    return () => clearTimeout(starAnimationTimeout);
  }, []);

  // Circles animation
  useEffect(() => {
    if (starAnimationComplete) {
      const totalCircles = 6;
      let currentIndex = 0;

      const animateCircles = () => {
        setVisibleCircles([currentIndex]);
        setHidingCircles([]);
        currentIndex++;
        if (currentIndex < totalCircles) {
          setTimeout(animateCircles, 200);
        } else {
          setTimeout(() => {
            setVisibleCircles([]);
            setCircleAnimationComplete(true);
          }, 100);
        }
      };
      animateCircles();
    }
  }, [starAnimationComplete]);

  // Creativity images animation
  useEffect(() => {
    if (circleAnimationComplete) {
      const totalImages = 6;
      let currentIndex = 0;
      const interval = setInterval(() => {
        setVisibleImages((prev) => [...prev, currentIndex]);
        currentIndex++;
        if (currentIndex >= totalImages) {
          clearInterval(interval);
          setIsCreativityTextComplete(true);
        }
      }, 300);
    }
  }, [circleAnimationComplete]);

  return (
    <div className="star-animation">
      <div className="sa-star-comp">
         <img src="/animated-square.svg" className="bg-svg" alt="" />
      </div>
      <div className="sa-creativity-text">
        {[1, 2, 3, 4, 5, 6].map((num, index) => (
          <img
            key={index}
            className={`creativity${num}`}
            src={`./popup-creativity${num}.svg`}
            alt={`creativity${num}`}
            style={{ opacity: visibleImages.includes(index) ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="suggestion-text">
        <div className="suggestion">
        <div className="sg-hero">
           <button className="btn-bg">
      <img className="plus-icon black" src="./plus-black.svg" alt="" />
      <img className="plus-icon white" src="./plus-color.svg" alt="" />
    </button>
          <div className="sa-img-wrapper">
  <img className="sa-img silver" src="./suggestion-silver.svg" alt="" />
  <img className="sa-img blue" src="./suggestion-color.svg" alt="" />
</div>
        </div>
          <h className="sg-hg">Generate Critical Research Objectives</h>
          <p className="sg-content">Based on our [product name with description] and [target audience],
           identify the most critical research objectives to inform our product development strategy.
            Produce it in Key research question form. Consider current market trends, emerging technologies,
             and potential user pain points to ensure we deliver a solution that meets or exceeds customer expectations.</p>
        </div>
        <div className="suggestion">
        <div className="sg-hero">
           <button className="btn-bg">
      <img className="plus-icon black" src="./plus-black.svg" alt="" />
      <img className="plus-icon white" src="./plus-color.svg" alt="" />
    </button>
          <div className="sa-img-wrapper">
  <img className="sa-img silver" src="./suggestion-silver.svg" alt="" />
  <img className="sa-img blue" src="./suggestion-color.svg" alt="" />
</div>
        </div>
          <h className="sg-hg">Generate Critical Research Objectives</h>
          <p className="sg-content">Based on our [product name with description] and [target audience],
           identify the most critical research objectives to inform our product development strategy.
            Produce it in Key research question form. Consider current market trends, emerging technologies,
             and potential user pain points to ensure we deliver a solution that meets or exceeds customer expectations.</p>
        </div>
        <div className="suggestion">
        <div className="sg-hero">
           <button className="btn-bg">
      <img className="plus-icon black" src="./plus-black.svg" alt="" />
      <img className="plus-icon white" src="./plus-color.svg" alt="" />
    </button>
          <div className="sa-img-wrapper">
  <img className="sa-img silver" src="./suggestion-silver.svg" alt="" />
  <img className="sa-img blue" src="./suggestion-color.svg" alt="" />
</div>
        </div>
          <h className="sg-hg">Generate Critical Research Objectives</h>
          <p className="sg-content">Based on our [product name with description] and [target audience],
           identify the most critical research objectives to inform our product development strategy.
            Produce it in Key research question form. Consider current market trends, emerging technologies,
             and potential user pain points to ensure we deliver a solution that meets or exceeds customer expectations.</p>
        </div>
      </div>
    </div>
  );
};

export default Animationafterslideup;