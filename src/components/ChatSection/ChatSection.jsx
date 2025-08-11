import { p } from "framer-motion/client";
import { useChat } from "../Contexts/ChatContext";
import "./chatsection.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { useRef, useEffect, useState } from "react";
import Loaderanimation from "./Loaderanimation";
import { chatWithAI } from "./chatAPI";
import ShareModal from "./ShareModal"; // adjust path if needed

const ChatSection = () => {
  
const [showShareModal, setShowShareModal] = useState(false);
const [shareLink, setShareLink] = useState(""); // generate dynamically if needed
const [openMenuIndex, setOpenMenuIndex] = useState(null);

const handleMoreClick = (idx) => {
  setOpenMenuIndex(openMenuIndex === idx ? null : idx);
};

  const { chatHistory, setChatHistory } = useChat();
  console.log("Chat History:", chatHistory);
  const [editingIndex, setEditingIndex] = useState(null);
const [editedText, setEditedText] = useState("");
 const [loadingImages, setLoadingImages] = useState({});
 const bottomRef = useRef(null);
   useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);
const formatAIOutputWithEmojis = (text = "") => {
  return text
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Tip:)/gi, "$1\n💡 $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Note:)/gi, "$1\n📝 $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Warning:)/gi, "$1\n⚠️ $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Error:)/gi, "$1\n❌ $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Success:)/gi, "$1\n✅ $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Conclusion:)/gi, "$1\n📌 $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Result:)/gi, "$1\n📊 $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Example:)/gi, "$1\n🔍 $2")
    .replace(/(^|\n)(\s*(?:[-*]|\d+\.)?\s*\*\*Steps:)/gi, "$1\n🪜 $2");
};

const [animatedResponses, setAnimatedResponses] = useState({});
useEffect(() => {
  chatHistory.forEach((item, idx) => {
    if (!item.loading && !animatedResponses[idx]) {
      const words = formatAIOutputWithEmojis(item.output || "").split(" ");
      let i = 0;

      const interval = setInterval(() => {
        setAnimatedResponses((prev) => ({
          ...prev,
          [idx]: (prev[idx] || "") + words[i] + " ",
        }));
        i++;
        if (i >= words.length) {
          clearInterval(interval);
        }
      }, 40); // speed of typing

    }
  });
}, [chatHistory]);
const sendEditedPromptToAI = async (idx, promptText) => {
  try {
    const aiResponse = await chatWithAI(promptText); // same as handleSend
    const updatedHistory = [...chatHistory];
    updatedHistory[idx].output = aiResponse;
    updatedHistory[idx].loading = false;
    setChatHistory(updatedHistory);
  } catch (err) {
    const updatedHistory = [...chatHistory];
    updatedHistory[idx].output = "Error: Could not get response.";
    updatedHistory[idx].loading = false;
    setChatHistory(updatedHistory);
  }
};
 const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };
const isCustomTitle =
  chatHistory.length > 0 &&
  chatHistory[0].name &&
  chatHistory[0].name !== "Untitled chat";
  return (
    <div className="chat-history">
    {chatHistory.length > 0 && <div className="chat-fade-top" />}
   <div className={`chat-name-svg-wrapper ${isCustomTitle ? "custom-title" : ""}`}>
 <svg xmlns="http://www.w3.org/2000/svg" width="236" height="70" viewBox="0 0 236 70" fill="none">
  <g filter="url(#filter0_d_28298_12450)">
    <path d="M22 0H214L193.294 33.9706C189.119 40.8204 181.677 45 173.655 45H62.7778C54.8313 45 47.4476 40.898 43.2495 34.1509L22 0Z" fill="white"/>
    <path d="M213.11 0.5L192.867 33.71C188.783 40.4108 181.502 44.5 173.654 44.5H62.7773C55.0037 44.4998 47.7807 40.487 43.6738 33.8867L22.9004 0.5H213.11Z" stroke="#EDEDED"/>
  </g>
  <defs>
    <filter id="filter0_d_28298_12450" x="0" y="-19" width="236" height="89" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feFlood flood-opacity="0" result="BackgroundImageFix"/>
      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
      <feOffset dy="3"/>
      <feGaussianBlur stdDeviation="11"/>
      <feComposite in2="hardAlpha" operator="out"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.091 0"/>
      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_28298_12450"/>
      <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_28298_12450" result="shape"/>
    </filter>
  </defs>
</svg>
  <div className="chat-name-content"onClick={toggleDropdown}>
    <span>Untitled chat</span>
     <img
            src={dropdownOpen ? "/up.svg" : "/down.svg"}
            alt="Toggle Arrow"
            className="arrow-icon"
          />
  </div>
        {dropdownOpen && (
          <div className="chat-dropdown-menu">
            <div className="dropdown-item"><img className="drop" src="/shares.svg"/> Share</div>
            <div className="dropdown-item"><img className="drop" src="/star.svg"/> Star</div>
            <div className="dropdown-item"><img className="drop" src="/download.svg"/> Download</div>
            <div className="dropdown-item"><img className="drop" src="/delete.svg"/> Delete</div>
          </div>
        )}
</div>

      {chatHistory.map((item, idx) => (
                <div key={idx} className="chat-message">
          <div className="user-message">
{editingIndex !== idx && item.input.text?.trim() && (
  <div className="edit-button-container">
    <img
      src="./prompt-edits.svg"
      alt="Edit"
      className="edit-icon default-icon"
    />
    <img
      src="./prompt-black-edit.svg"
      alt="Edit Hover"
      className="edit-icon hover-icon"
      onClick={() => {
        setEditingIndex(idx);
        setEditedText(item.input.text);
        setLoadingImages((prev) => ({ ...prev, [idx]: true }));
      }}
    />
  </div>
)}
{(item.input.image || item.input.text?.trim()) && (
  <div className="user-content">
    {item.input.image && (
      <div className="image-wrapper">
        {loadingImages[idx] !== false ? (
          <>
            <div className="loader-svg">
              <div className="rotating-bg" />
              <div className="loader-inside"></div>
              <p className="text-loader">Analyzing image...</p>
            </div>
            <img
              src={URL.createObjectURL(item.input.image)}
              alt="preload"
              style={{ display: "none" }}
              onLoad={() => {
                setTimeout(() => {
                  setLoadingImages((prev) => ({ ...prev, [idx]: false }));
                }, 5000);
              }}
            />
          </>
        ) : (
          <img
            src={URL.createObjectURL(item.input.image)}
            alt="User upload"
            className="chat-image"
          />
        )}
      </div>
    )}

    {editingIndex === idx ? (
      <div className="edit-mode">
        <textarea
          className="edit-input"
          value={editedText}
          onChange={(e) => {
            setEditedText(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
          autoFocus
        />
        <div className="edit-buttons">
          <button
            className="cancel-btn"
            onClick={() => setEditingIndex(null)}
          >
            <p>Cancel</p>
          </button>
          <button
            className="send-btn"
            onClick={() => {
              const updatedHistory = [...chatHistory];
              updatedHistory[idx].input.text = editedText;
              updatedHistory[idx].output = "";
              updatedHistory[idx].loading = true;
              setChatHistory(updatedHistory);
              setEditingIndex(null);
              sendEditedPromptToAI(idx, editedText);
            }}
          >
            <p>Send</p>
          </button>
        </div>
      </div>
    ) : (
      item.input.text?.trim() && <span>{item.input.text}</span>
    )}
  </div>
)}

          </div>
          <div className="ai-message">
            {item.loading ? (
              <Loaderanimation/>
            ) : (
                <div className="ai-response-wrapper">
  <div className="ai-response-container">
    <ReactMarkdown
  children={formatAIOutputWithEmojis(item.output || "")}
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeRaw]}
/>
  </div>
  <div className="response-action-bar">
  <div className="action-btn">
    <img src="./refresh.svg" className="icon default-icon" alt="refresh" />
    <img src="./refresh-black.svg" className="icon hover-icon" alt="refresh-hover" />
  </div>
  <div className="action-btn">
    <img src="./copy.svg" className="icon default-icon" alt="copy" />
    <img src="./copy-black.svg" className="icon hover-icon" alt="copy-hover" />
  </div>
  <div className="action-btn" onClick={() => {
  setShareLink("https://yourapp.com/share/document123"); // generate based on context
  setShowShareModal(true);
}}>
    <img src="./share.svg" className="icon default-icon" alt="share" />
    <img src="./share-black.svg" className="icon hover-icon" alt="share-hover" />
  </div>
  <div className="action-btn more-options">
  <img
    src="./3dots.svg"
    className="icon default-icon"
    alt="more"
    onClick={() => handleMoreClick(idx)}
  />
  <img
    src="./3dots-black.svg"
    className="icon hover-icon"
    alt="more-hover"
    onClick={() => handleMoreClick(idx)}
  />
  
  {openMenuIndex === idx && (
    <div className="more-dropdown">
      <div className="dropdown-option" onClick={() => alert("Viewing source...")}>
        <img src="./view-source.svg" alt="View Source" className="dropdown-icon" />
         <span>View Source</span>
      </div>
      <div className="dropdown-option" onClick={() => alert("Reported.")}>
        <img src="./report.svg" alt="View Source" className="dropdown-icon" />
         <span>Report</span>
      </div>
    </div>
  )}
</div>

</div>
</div>
            )}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
      {chatHistory.length > 0 && <div className="chat-fade-bottom" />}

      {showShareModal && (
  <ShareModal
    onClose={() => setShowShareModal(false)}
    documentLink={shareLink}
  />
)}

    </div>
    
  );
};
export default ChatSection;
