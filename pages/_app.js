import Head from "next/head";
import "../styles/globals.css";
import Layout from "@/components/layout/layout";
import { NotificationContextProvider } from "@/store/notification-context";
export default function App({ Component, pageProps }) {
  return (
    <NotificationContextProvider>
      <Layout>
        <Head>
          <title>Evnents Project</title>
          <meta name="description" content="find your events" />
          <meta
            name="viewport"
            content="initial-scale=1.0,width=device-width"
          />
        </Head>
        <Component {...pageProps} />
      </Layout>
    </NotificationContextProvider>
  );
}
