import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag } from "lucide-react";
import { Markdown, readingMinutes } from "../lib/markdown.jsx";
import { formatDate } from "../lib/format.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { getPost, sortedPosts } from "../content/journal.js";
import { getProject } from "../content/projects.js";
import NotFound from "./NotFound.jsx";

export default function JournalPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  usePageMeta(post ? post.title : "Not Found", {
  description: post?.summary,
  noindex: !post,
});
  if (!post) return <NotFound />;

  const all = sortedPosts();
  const i = all.findIndex((p) => p.slug === post.slug);
  const newer = all[i - 1];
  const older = all[i + 1];
  const project = post.project ? getProject(post.project) : null;

  return (
    <div className="container" style={{ paddingBottom: 96 }}>
      <article className="article">
        <div className="page-top">
          <Link to="/journal" className="crumb">
            <ArrowLeft size={15} aria-hidden="true" />
            Engineering Journal
          </Link>
        </div>
        <header className="article-head">
          <div className="article-meta">
            <span style={{ color: "var(--teal)" }}>
              <Tag size={13} aria-hidden="true" />
              {post.category}
            </span>
            <span>
              <CalendarDays size={13} aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date, { year: "numeric", month: "long", day: "numeric" })}</time>
            </span>
            <span>
              <Clock size={13} aria-hidden="true" />
              {readingMinutes(post.body)} min read
            </span>
          </div>
          <h1>{post.title}</h1>
          <p className="lead">{post.summary}</p>
        </header>

        <div className="prose">
          <Markdown source={post.body} />
        </div>

        <footer className="article-foot">
          {project && (
            <Link to={`/projects/${project.id}`} className="text-link">
              View {project.name} page
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          {(newer || older) && (
            <nav className="pager" aria-label="More entries">
              {older ? (
                <Link to={`/journal/${older.slug}`} className="card">
                  <span className="eyebrow">Older entry</span>
                  <strong>{older.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link to={`/journal/${newer.slug}`} className="card next">
                  <span className="eyebrow">Newer entry</span>
                  <strong>{newer.title}</strong>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </footer>
      </article>
    </div>
  );
}
