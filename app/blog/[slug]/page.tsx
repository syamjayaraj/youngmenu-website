import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Site } from "@/app/components/site";
import { CmsImage } from "@/app/components/cms-image";
import { BlogRichText } from "@/app/components/blog-rich-text";
import {
  formatBlogDate,
  getBlogPostBySlug,
  getBlogPosts,
} from "@/app/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  const description =
    post.excerpt ??
    `Read ${post.title} on the YoungMenu blog.`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.publishedDate ?? undefined,
      images: post.coverImageUrl
        ? [{ url: post.coverImageUrl, alt: post.coverImageAlt ?? post.title }]
        : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const dateLabel = formatBlogDate(post.publishedDate);

  return (
    <Site>
      <article className="wrap article enter">
        <h1>{post.title}</h1>
        {dateLabel ? <p className="article-meta">{dateLabel}</p> : null}
        {post.coverImageUrl ? (
          <CmsImage
            src={post.coverImageUrl}
            alt={post.coverImageAlt ?? post.title}
            width={post.coverImageWidth}
            height={post.coverImageHeight}
            className="article-image"
            priority
            sizes="(max-width: 960px) 100vw, 960px"
          />
        ) : null}
        <BlogRichText content={post.content} />
        <p className="article-end">
          <Link href="/blog">All articles</Link>
          <Link href="/contact">Contact us</Link>
        </p>
      </article>
    </Site>
  );
}
