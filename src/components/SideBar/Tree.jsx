import React, { useState, useRef, useEffect } from "react";
import "./SidebarCSS/Tree.css";

// TreeNode Component
const TreeNode = ({ node }) => {
  const { name, icon, children } = node;
  const [isExpanded, setIsExpanded] = useState(false);
    const [thumbTop, setThumbTop] = useState(0);
  const scrollRef = useRef(null);
const firstChildRef = useRef(null);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };
const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollRatio = el.scrollTop / (el.scrollHeight - el.clientHeight);
    setThumbTop(scrollRatio * (el.clientHeight - 30)); // 30 = thumb height
  };

  useEffect(() => {
    const current = scrollRef.current;
    if (current) current.addEventListener("scroll", handleScroll);
    return () => {
      if (current) current.removeEventListener("scroll", handleScroll);
    };
  }, []);
const [hoveredIndex, setHoveredIndex] = useState(null);
const [clickedChildIndex, setClickedChildIndex] = useState(0);
const lineHeight = `${(clickedChildIndex + 1) * 40}px`;

  return (
    <div className="tree-node">
      <div className="tree-node-head">
        <div onClick={handleToggle} className="tnh-sec">
          <img src={icon} alt={name} />
          <p>{name}</p>
        </div>
        <div className="tree-arrow" onClick={handleToggle}>
          {isExpanded ? (
            <img src="./sb-up-arrow.svg" alt="arrow" />
          ) : (
            <img src="./sb-down-arrow.svg" alt="arrow" />
          )}
        </div>
      </div>
{isExpanded && children && (
  <div
    className="tree-node-children-scroll"
    ref={scrollRef}
    style={{
      "--line-height": lineHeight,
    }}
  >
    <div className="ellipse-indicator" />
    <div className="tree-node-children">
      {children.map((child, index) => (
        <div
          key={index}
          className="tree-child-item"
          onClick={() => setClickedChildIndex(index)}
          onMouseEnter={() => setHoveredIndex(index)}
        >
          <p>{child.name}</p>
        </div>
      ))}
    </div>
  </div>
)}
    </div>
  );
};

// Tree Component
const Tree = ({ data }) => {
  return (
    <div className="tree">
      {data.map((node, index) => (
        <TreeNode key={index} node={node} />
      ))}
    </div>
  );
};

export default Tree;
