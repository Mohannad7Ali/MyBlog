import { createContext, useEffect, useState } from "react";

const NotificationContext = createContext({
  notification: null,
  showNotification: function (NotificationData) {},
  hideNotification: function () {},
});

export function NotificationContextProvider(props) {
  const [activeNotification, setActiveNotification] = useState();
  function showNotification(NotificationData) {
    setActiveNotification(NotificationData);
  }
  function hideNotification() {
    setActiveNotification(null);
  }
  // useEffect(() => {
  //   if (
  //     activeNotification &&
  //     (activeNotification.status === "error" ||
  //       activeNotification.status === "success")
  //   ) {
  //     const timer = setTimeout(() => {
  //       setActiveNotification(null);
  //     }, 3000);
  //     return () => {
  //       clearTimeout(timer);
  //     };
  //   }
  // }, [activeNotification]);
  const context = {
    notification: activeNotification,
    showNotification: showNotification,
    hideNotification: hideNotification,
  };

  return (
    <NotificationContext.Provider value={context}>
      {props.children}
    </NotificationContext.Provider>
  );
}
export default NotificationContext;
