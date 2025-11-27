import PostContent from "@/components/posts/post-detail/post-content";
import { getPostData, getPostsFiles } from "@/lib/posts-util";
import { Fragment } from "react";
import Head from "next/head";

function SinglePostPage({ post }) {
  // Make sure you're passing the `post` object directly to PostContent

  return (
    <Fragment>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.excerpt} />
      </Head>
      <PostContent post={post} />
    </Fragment>
  );
}

export async function getStaticProps(context) {
  const { slug } = context.params; // Get the slug from the context.params
  const data = getPostData(slug); // Get the data for the post

  if (!data) {
    return {
      notFound: true, // Return 404 if the post data doesn't exist
    };
  }

  return {
    props: { post: data }, // Pass the post as a prop to the page
    revalidate: 1000, // Optional: revalidate the page at an interval (for ISR)
  };
}

export async function getStaticPaths() {
  const files = getPostsFiles(); // Get all the markdown files
  const slugs = files.map((file) => file.replace(/\.md$/, "")); // Extract the slugs

  return {
    paths: slugs.map((slug) => ({ params: { slug } })), // Define the paths
    fallback: "blocking", // Use blocking to prevent 404 errors for new posts
  };
}

export default SinglePostPage;
