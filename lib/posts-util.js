import fs from "fs";
import path from "path";
import matter from "gray-matter";

function getPostData(filename) {
  const postPath = path.join(process.cwd, "posts", filename);
  const post = fs.readFileSync(postPath, "utf-8");
  const { data, content } = matter(post);
  const postSlug = filename.replace(/\.md$/, "");
  const postData = {
    ...data,
    content,
    slug: postSlug,
  };
  return postData;
}
function getAllPosts() {
  const postsPath = path.join(process.cwd, "posts");
  const postsFiles = fs.readdirSync(postsPath);
  const postsData = postsFiles.map((post) => getPostData);
  const sortedPost = postsData.sort((postA, postB) =>
    postA.date > postB.date ? -1 : 1
  );
  return sortedPost;
}
function getFeaturedPosts() {
  const posts = getAllPosts();
  const featured = posts.filter((post) => post.isFeatured);
  return featured;
}
