import { useMemo, useState } from "react";
import PostList from "../components/PostList.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { sortedPosts } from "../content/journal.js";

export default function Journal() {
  usePageMeta("Engineering Journal", {
  description:
    "Engineering notes, release updates, and architectural writeups from Zelivon Labs.",
});
  const all = sortedPosts();
  const categories = useMemo(() => ["All", ...new Set(all.map((p) => p.category))], [all]);
  const [filter, setFilter] = useState("All");
  const posts = filter === "All" ? all : all.filter((p) => p.category === filter);

  return (
    <div className="grid-backdrop" style={{ paddingBottom: 96 }}>
      <div className="container">
        <header className="page-head">
          <span className="eyebrow section-index">Engineering Journal</span>
          <h1>Lab notes from Zelivon Labs</h1>
          <p className="lead">
            Plain-English engineering notes on how we design, protect, and speed up our software. Every figure here comes directly from our public repositories.
          </p>
        </header>
        {categories.length > 2 && (
          <div className="filter-tabs" role="group" aria-label="Filter by category" style={{ marginBottom: 28 }}>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        )}
        {posts.length ? <PostList posts={posts} /> : <p className="empty">No entries yet.</p>}
      </div>
    </div>
  );
}
