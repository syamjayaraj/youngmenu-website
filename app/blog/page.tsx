import type { Metadata } from "next";
import { PageHead } from "@/app/components/page-head";
import { Posts } from "@/app/components/posts";
import { Site } from "@/app/components/site";
import { getBlogPosts } from "@/app/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "News, product updates, and stories from YoungMenu for restaurants, cafes, and home bakers.",
  alternates: {
    canonical: "/blog",
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const featured =
    posts.find((post) => post.isFeatured) ?? (posts.length > 0 ? posts[0] : null);
  const ordered = featured
    ? [featured, ...posts.filter((post) => post.slug !== featured.slug)]
    : posts;

  return (
    <Site>
      <PageHead
        label="Blog"
        title="Stories from the food business."
        copy="Product updates, tips on running a restaurant, and news from the YoungMenu team."
      />
      <section className="wrap blog">
        {ordered.length > 0 ? (
          <Posts posts={ordered} lead />
        ) : (
          <div className="blog-empty">
            <h2>No articles yet</h2>
            <p className="copy">Check back soon.</p>
          </div>
        )}
      </section>
    </Site>
  );
}
