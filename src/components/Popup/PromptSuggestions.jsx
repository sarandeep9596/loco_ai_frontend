import React, { useState } from "react";
import "./PromptSuggestions.css";

const PromptSuggestions = ({
  recommended = [],
  recent = [],
  onSelect,
}) => {
  const [activeTab, setActiveTab] = useState("recommended");

  const promptsToShow =
    activeTab === "recommended" ? recommended : recent;

  return (
    <div className="suggestions-container">
      <div className="suggestions-tabs">
        <button
          className={`suggestion-tab ${activeTab === "recommended" ? "active" : ""}`}
          onClick={() => setActiveTab("recommended")}
        >
          <img
            src={
              activeTab === "recommended"
                ? "./recom-gradient.svg"
                : "./recom-black.svg"
            }
            alt="Recommended"
            className="tab-icon"
          />
          <span className="tab-text">RECOMMENDED PROMPTS</span>
        </button>

        <button
          className={`suggestion-tab ${activeTab === "recent" ? "active" : ""}`}
          onClick={() => setActiveTab("recent")}
        >
          <img
            src={
              activeTab === "recent"
                ? "./recent-gradient.svg"
                : "./recent-black.svg"
            }
            alt="Recent"
            className="tab-icon"
          />
          <span className="tab-text">RECENTLY USED PROMPTS</span>
        </button>
      </div>

      <div className="suggestions-section">
        <div className="suggestions-list">
          {promptsToShow.map((prompt, idx) => (
  <button
    key={idx}
    className="suggestion-btn"
    onClick={() => onSelect(prompt)}
  >
    <img
      src="./search.svg" 
      alt="prompt-icon"
      className="prompt-icon"
    />
      <div className="prompt-text-content">
      <div className="prompt-title">{prompt.title}</div>
      <div className="prompt-description">{prompt.description}</div>
    </div>
  </button>
))}
        </div>
      </div>
    </div>
  );
};

export default PromptSuggestions;
