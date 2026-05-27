import { getBlogs } from "@/lib/api";
import Link from "next/link";

export const metadata = {
  title: "Blog — Pinu Alliances",
  description:
    "Read the latest insights on outsourcing, HR management, and workforce solutions from Pinu Alliances.",
};

export default async function BlogsPage() {
  let blogs = [];

  try {
    blogs = await getBlogs();
  } catch {
    blogs = [];
  }

  return (
    <>
      <div className="container">
        <div className="blog-header">
          <h1>Our Blog</h1>
          <p>Insights on outsourcing, HR, and workforce management</p>
        </div>

        {blogs.length === 0 ? (
          <p className="blog-empty">No blog posts yet. Check back soon!</p>
        ) : (
          <div className="blog-list">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.slug}`}
                className="blog-card"
              >
                <p className="blog-date">
                  {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h2>{blog.title}</h2>
                <p className="blog-excerpt">{blog.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
