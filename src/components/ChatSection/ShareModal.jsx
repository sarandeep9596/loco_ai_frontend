import "./ShareModal.css";
const ShareModal = ({ onClose, documentLink }) => {
  return (
    <div className="share-modal-overlay" onClick={onClose}>
    <div className="share-model-border">
      <div className="share-modal-container" onClick={(e) => e.stopPropagation()}>
       <button className="close-button" onClick={onClose}>
        <img src="./close-cut.svg" alt="Close" />
       </button>
      <div className="share-svg-outer">
        <div className="share-svg-border">
          <img src="./share-gradient.svg" alt="Share Icon" className="share-svg" />
        </div>
      </div>
      <div className="modal-header-grid">
        <div className="grid-highlight-rect1"></div>
        <div className="grid-highlight-rect2"></div>
      </div>
        <h2>Share this document</h2>
        <div className="share-detail">
        <div className="link-name">
        <div className="share-link" onClick={() => navigator.clipboard.writeText(documentLink)}>
  <span className="gradient-text">{documentLink}</span>
</div>

        <button onClick={() => navigator.clipboard.writeText(documentLink)} className="copy-button">
          <img src="./copy-black.svg"/>
        </button>
        </div>
       
        <div className="share-platforms">
          <button onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(documentLink)}`)}>
          <img src="./gmail-color.svg"/>
          </button>
          <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(documentLink)}`)}>
          <img src="./whatsapp-color.svg"/>
          </button>
          <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(documentLink)}`)}>
          <img src="./linkdin-color.svg"/>
          </button>
           <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(documentLink)}`)}>
          <img src="./facebook-color.svg"/>
          </button>
           <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(documentLink)}`)}>
          <img src="./reddit-color.svg"/>
          </button>
        </div>
         </div>
      </div>
    </div>
    </div>
  );
};

export default ShareModal;
