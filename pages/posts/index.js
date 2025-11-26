import AllPosts from "@/components/posts/all-posts";
import { getAllPosts } from "@/lib/posts-util";

// const posts = [
//   {
//     title: "Getting Started with NextJS",
//     image: "nextjs.jpg",
//     slug: "getting-started-nextjs",
//     excerpt:
//       "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
//     isFeatured: true,
//   },
//   {
//     title: "Mastering JavaScript",
//     excerpt:
//       "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
//     image: "nextjs.jpg",
//     slug: "nextjs",
//     isFeatured: false,
//     date: "2021-10-30",
//   },
//   {
//     title: "Getting Started with NextJS",
//     image: "nextjs.jpg",
//     slug: "getting-started-nextjs",
//     excerpt:
//       "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
//     isFeatured: true,
//   },
//   {
//     title: "Mastering JavaScript",
//     excerpt:
//       "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
//     image: "nextjs.jpg",
//     slug: "nextjs",
//     isFeatured: false,
//     date: "2021-10-30",
//   },
//   {
//     title: "Getting Started with NextJS",
//     image: "nextjs.jpg",
//     slug: "getting-started-nextjs",
//     excerpt:
//       "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
//     isFeatured: true,
//   },
//   {
//     title: "Mastering JavaScript",
//     excerpt:
//       "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
//     image: "nextjs.jpg",
//     slug: "nextjs",
//     isFeatured: false,
//     date: "2021-10-30",
//   },
// ];
function PostsPage(props) {
  return <AllPosts posts={props.posts} />;
}
export function getStaticProps() {
  const allposts = getAllPosts();
  return {
    props: {
      posts: allposts,
    },
    revalidate: 2000,
  };
}
export default PostsPage;
