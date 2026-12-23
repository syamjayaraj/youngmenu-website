import Link from "next/link";
import { PageHead } from "@/app/components/page-head";
import { Site } from "@/app/components/site";

export default function BlogPostNotFound() {
  return (
    <Site>
      <PageHead
        label="Blog"
        title="Article not found."
        copy="It may have been removed, or the link is not right."
      >
        <Link href="/blog" className="button">
          View all articles
        </Link>
      </PageHead>
    </Site>
  );
}
