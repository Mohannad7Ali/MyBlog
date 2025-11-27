import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang="en">
        <Head>{/* Place global <link> or <meta> tags here */}</Head>
        <body>
          <Main />
          <NextScript />
          <div className="notif"></div>
        </body>
      </Html>
    );
  }
}

export default MyDocument;
