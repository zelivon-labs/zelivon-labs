import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "../lib/format.js";
import { readingMinutes } from "../lib/markdown.jsx";

export default function PostList({ posts }) {
  return (
    <div className="post-list">
      {posts.map((post) => (
        <Link to={`/journal/${post.slug}`} className="post-row" key={post.slug}>
          <div className="post-meta">
            <span className="cat">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingMinutes(post.body)} min read</span>
          </div>
          <div>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
          </div>
          <ArrowUpRight className="arrow" size={20} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
