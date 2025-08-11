import { createContext, useContext, useState } from "react";

const StatusContext = createContext();

export const useStatus = () => useContext(StatusContext);

export const StatusProvider = ({ children }) => {
  // Your existing status state
  const [status, setStatus] = useState({
    text: "Welcome Home",
    subText: "",
  });

  // Your existing mesgCnt state
  const [mesgCnt, setMesgCnt] = useState(0);

  // NEW: Add alerts state as an array of strings
  const [alerts, setAlerts] = useState([]);
// Store all chats with unique IDs
  const [chats, setChats] = useState([]); // [{ id, title, ... }]
    // Create a chat with unique id and title
  const createChat = (title) => {
    // Simple unique id generator (use nanoid or uuid for production)
    const id = Math.random().toString(36).substr(2, 9);
    const newChat = { id, title, createdAt: Date.now() };
    setChats((prev) => [...prev, newChat]);
    return newChat;
  };

   // Find chat by id
  const getChatById = (id) => chats.find((chat) => chat.id === id);
  return (
    <StatusContext.Provider
      value={{ status,
       setStatus,
        mesgCnt,
        setMesgCnt,
        alerts,
        setAlerts,
        chats,
        setChats,
        createChat,
        getChatById, }}
    >
      {children}
    </StatusContext.Provider>
  );
};
