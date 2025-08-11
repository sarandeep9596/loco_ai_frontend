import React from "react";
import { useStatus } from "../StatusProvider";
import { useNavigate } from "react-router-dom"; // react-router v6+
import "./SidebarCSS/Alert.css";

const Alerts = () => {
  const { alerts, mesgCnt, setMesgCnt, setAlerts } = useStatus();
  const navigate = useNavigate();

  // Helper to get formatted current date and time e.g. "Mon 15:00"
  const getCurrentDateTime = () => {
    const now = new Date();
    const day = now.toLocaleDateString("en-US", { weekday: "short" });
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return `${day} ${time}`;
  };

  // Add sample alert with chatId to navigate to
  const addAlert = () => {
    const newAlert = {
      chatId: "enhancing-power-of-ai", // Example chat ID for routing
      title: "Chat Expiry",
      datetime: getCurrentDateTime(),
      message:
        "Your chat ‘Enhancing the power of AI’ is going to get expired in the next 5 days.",
    };
    setAlerts([...alerts, newAlert]);
    setMesgCnt(mesgCnt + 1);
  };

  // Handler to navigate on alert click
  const onAlertClick = (chatId) => {
    if (chatId) {
      navigate(`/chat/${chatId}`);
    }
  };

  return (
    <div className="sb-alerts">
      <div className="sb-name">
        <p className="name">Alerts ({mesgCnt})</p>
        <button onClick={addAlert}>Add Alert</button>
      </div>

      <div className="state-sec">
        {alerts.length === 0 ? (
          <>
            <img src="./no-alerts.svg" alt="no-alerts" className="no-allerts" />
            <div className="state-sec-txt">
              <p className="p1">Wow! A clean slate</p>
              <p className="p2">You have no new alerts</p>
            </div>
          </>
        ) : (
          <ul className="alerts-list">
            {alerts.map((alert, index) => (
              <li
                key={index}
                className="alert-item"
                onClick={() => onAlertClick(alert.chatId)}
                style={{ cursor: alert.chatId ? "pointer" : "default" }}
                role={alert.chatId ? "link" : undefined}
                tabIndex={alert.chatId ? 0 : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && alert.chatId) onAlertClick(alert.chatId);
                }}
              >
                <div className="alert-header">
                  <span className="alert-title-wrap">
                    <span className="custom-bullet"></span>
                    <span className="alert-title">{alert.title}</span>
                  </span>
                  <span className="alert-datetime">{alert.datetime}</span>
                </div>
                <div className="alert-message">{alert.message}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Alerts;
