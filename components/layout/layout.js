import { Fragment, useContext } from "react";
import MainHeader from "./header";
import NotificationContext from "@/store/notification-context";
import Notification from "../ui/notification";
export default function Layout({ children }) {
  const notifCtx = useContext(NotificationContext);
  const activeNotification = notifCtx.notification;
  return (
    <Fragment>
      {activeNotification && (
        <Notification
          title={activeNotification.title}
          message={activeNotification.message}
          status={activeNotification.status}
        />
      )}
      <MainHeader />
      <main>{children}</main>
    </Fragment>
  );
}
