import { getBlogBySlug } from "@/lib/api";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return { title: "Blog Not Found — Pinu Alliances" };
  }
  return {
    title: `${blog.title} — Pinu Alliances`,
    description: blog.excerpt || "",
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <article className="blog-detail">
      <Link href="/blogs" className="blog-back">
        ← Back to Blog
      </Link>
      <h1>{blog.title}</h1>
      <p className="blog-meta">
        Published on{" "}
        {new Date(blog.publishedAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </article>
  );
}
