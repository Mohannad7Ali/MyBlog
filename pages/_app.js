import Head from "next/head";
import "../styles/globals.css";
import Layout from "@/components/layout/layout";
import { NotificationContextProvider } from "@/store/notification-context";
import { Fragment } from "react";
export default function App({ Component, pageProps }) {
  return (
    <Fragment>
      <Head>
        <title>Mohannad Ali Blog</title>
        <meta name="description" content=">Mohannad Ali Blog" />
        <meta name="viewport" content="initial-scale=1.0,width=device-width" />
      </Head>
      <Component {...pageProps} />
    </Fragment>
  );
}
