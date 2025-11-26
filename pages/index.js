import FeaturedPosts from "@/components/home-page/featured-posts";
import Hero from "@/components/home-page/hero";
import { getFeaturedPosts } from "@/lib/posts-util";
import { Fragment } from "react";
const posts = [
  {
    title: "Getting Started with NextJS",
    image: "nextjs.jpg",
    slug: "getting-started-nextjs",
    excerpt:
      "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
    isFeatured: true,
  },
  {
    title: "Mastering JavaScript",
    excerpt:
      "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
    image: "nextjs.jpg",
    slug: "nextjs",
    isFeatured: false,
    date: "2021-10-30",
  },
  {
    title: "Getting Started with NextJS",
    image: "nextjs.jpg",
    slug: "getting-started-nextjs",
    excerpt:
      "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
    isFeatured: true,
  },
  {
    title: "Mastering JavaScript",
    excerpt:
      "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
    image: "nextjs.jpg",
    slug: "nextjs",
    isFeatured: false,
    date: "2021-10-30",
  },
  {
    title: "Getting Started with NextJS",
    image: "nextjs.jpg",
    slug: "getting-started-nextjs",
    excerpt:
      "NextJS is a the React framework for production - it makes building fullstack React apps and sites a breeze and ships with built-in SSR.",
    isFeatured: true,
  },
  {
    title: "Mastering JavaScript",
    excerpt:
      "JavaScript is the most important programming language for web development. You probably donot know it well enough!",
    image: "nextjs.jpg",
    slug: "nextjs",
    isFeatured: false,
    date: "2021-10-30",
  },
];
function HomePage(props) {
  console.log(props);
  return (
    <Fragment>
      <Hero />
      <FeaturedPosts posts={props.posts} />
    </Fragment>
  );
}
export async function getStaticProps() {
  const featuredPosts = getFeaturedPosts();
  return {
    props: {
      posts: featuredPosts,
    },
    revalidate: 2000,
  };
}
export default HomePage;
