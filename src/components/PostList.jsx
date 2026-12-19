import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getProject } from "../content/projects.js";

export default function PostList({ posts }) {
  return (
    <div className="post-list">
      {posts.map((post) => {
        const project = post.project ? getProject(post.project) : null;
        return (
          <Link to={`/journal/${post.slug}`} className="post-row" key={post.slug}>
            <div className="post-meta">
              <span className="cat">{project ? project.name : post.category}</span>
            </div>
            <div>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
            </div>
            <ArrowUpRight className="arrow" size={20} aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}
