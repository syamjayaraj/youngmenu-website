import Link from "next/link";
import { CmsImage } from "@/app/components/cms-image";
import { Logo } from "@/app/components/logo";
import { formatBlogDate, type BlogPost } from "@/app/lib/blog";

/** Article cards. The first can be shown large, as on the blog page. */
export function Posts({
  posts,
  lead = false,
  heading: Heading = "h2",
}: {
  posts: BlogPost[];
  lead?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <ul className={lead ? "posts has-lead enter" : "posts"}>
      {posts.map((post) => {
        const date = formatBlogDate(post.publishedDate);
        return (
          <li key={post.slug} data-reveal>
            <div className="post-image">
              {post.coverImageUrl ? (
                <CmsImage
                  src={post.coverImageUrl}
                  alt=""
                  width={post.coverImageWidth}
                  height={post.coverImageHeight}
                  sizes="(max-width: 640px) 100vw, 720px"
                />
              ) : (
                <Logo mark />
              )}
            </div>
            <div className="post-text">
              {date && (
                <time dateTime={post.publishedDate ?? undefined}>{date}</time>
              )}
              <Heading>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </Heading>
              {post.excerpt && <p>{post.excerpt}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
