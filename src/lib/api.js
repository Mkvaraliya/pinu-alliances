const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

function getHeaders() {
  const headers = { "Content-Type": "application/json" };
  if (STRAPI_API_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_API_TOKEN}`;
  }
  return headers;
}

const REVALIDATE_TIME = process.env.NODE_ENV === "development" ? 0 : 86400;

export async function getBlogs() {
  const res = await fetch(
    `${STRAPI_URL}/api/pinu-blogs?sort=publishedAt:desc&populate=*`,
    {
      headers: getHeaders(),
      next: {
        revalidate: REVALIDATE_TIME,
        tags: ["pinu-blogs"],
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  const data = await res.json();
  return data.data;
}

export async function getBlogBySlug(slug) {
  const res = await fetch(
    `${STRAPI_URL}/api/pinu-blogs?filters[slug][$eq]=${slug}&populate=*`,
    {
      headers: getHeaders(),
      next: {
        revalidate: REVALIDATE_TIME,
        tags: ["pinu-blog"],
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }

  const data = await res.json();
  return data.data?.[0] || null;
}

export async function submitLead(formData) {
  const res = await fetch(`${STRAPI_URL}/api/pinu-leads`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ data: formData }),
  });

  if (!res.ok) {
    throw new Error("Failed to submit form");
  }

  return res.json();
}
