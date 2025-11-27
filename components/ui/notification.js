import React, { useContext, useEffect, useState, ReactDOM } from "react";
import styles from "./notification.module.css";
import NotificationContext from "@/store/notification-context";

export default function Notification(props) {
  // onHide is a function from the parent to actually remove the component from state
  const { title, message, status, onHide } = props;
  const [isExiting, setIsExiting] = useState(false);
  const notifCtx = useContext(NotificationContext);

  // 1. Handle the Display Timer (3 Seconds)
  useEffect(() => {
    setIsExiting(false); // Reset if props change

    if (status === "success" || status === "error") {
      const timer = setTimeout(() => {
        setIsExiting(true); // Trigger the slide-out animation
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [status]);

  // 2. Handle the Animation Timer (0.5 Seconds)
  useEffect(() => {
    if (isExiting) {
      // Wait exactly 500ms (matching the CSS animation duration)
      // before calling onHide to remove it from the DOM.
      const animationTimer = setTimeout(() => {
        if (onHide) onHide();
      }, 500);

      return () => clearTimeout(animationTimer);
    }
  }, [isExiting, onHide]);

  // 3. Determine Styles
  let statusClasses = "";
  if (status === "success") statusClasses = styles.success;
  if (status === "pending") statusClasses = styles.pending;
  if (status === "error") statusClasses = styles.error;

  const activeClasses = `
    ${styles.notification} 
    ${statusClasses} 
    ${isExiting ? styles.exiting : ""}
  `;

  // If called without data, don't render
  if (!title && !message && !status) return null;

  return (
    <div className={activeClasses} onClick={notifCtx.hideNotification}>
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}
