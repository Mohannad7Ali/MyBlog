import ReactMarkdown from "react-markdown";
import Image from "next/image";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import atomDark from "react-syntax-highlighter/dist/cjs/styles/prism/atom-dark";
import js from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";

import PostHeader from "./post-header";
import classes from "./post-content.module.css";

SyntaxHighlighter.registerLanguage("js", js);
SyntaxHighlighter.registerLanguage("css", css);

function PostContent({ post }) {
  if (!post) {
    return <p>Loading post data...</p>;
  }

  console.log("Post Data Received:", post);
  console.log("Content Type:", typeof post.content);
  console.log("Raw Content:", post.content);

  const imagePath = `/images/posts/${post.slug}/${post.image}`;

  // Custom markdown components
  const customComponents = {
    h1: ({ children }) => <h1 className={classes.h1}>{children}</h1>,

    p: ({ node, children }) => {
      // Detect Markdown images inside <p>
      if (
        node.children &&
        node.children.length === 1 &&
        node.children[0].tagName === "img"
      ) {
        const image = node.children[0].properties;
        const altText = image.alt || "No description provided";

        return (
          <div className={classes.image}>
            <Image
              src={`/images/posts/${post.slug}/${image.src}`}
              alt={altText}
              width={600}
              height={300}
              layout="responsive"
            />
          </div>
        );
      }

      return <p>{children}</p>;
    },

    code: ({ inline, className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || "");
      const language = match ? match[1] : null;

      if (!inline && language) {
        return (
          <SyntaxHighlighter style={atomDark} language={language} {...props}>
            {String(children).replace(/\n$/, "")}
          </SyntaxHighlighter>
        );
      }

      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },

    img: (image) => {
      const altText = image.alt || "No description provided";

      return (
        <div className={classes.image}>
          <Image
            src={`/images/posts/${post.slug}/${image.src}`}
            alt={altText}
            width={600}
            height={300}
            layout="responsive"
          />
        </div>
      );
    },
  };

  return (
    <article className={classes.content}>
      {/* Post Header */}

      <PostHeader title={post.title} image={imagePath} />

      {/* Markdown Renderer */}
      <ReactMarkdown components={customComponents}>
        {post.content}
      </ReactMarkdown>
    </article>
  );
}

export default PostContent;
