import PostList from "../components/PostList.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { sortedPosts } from "../content/journal.js";

export default function Journal() {
  usePageMeta("Engineering Journal", {
    description:
      "In-depth engineering notes from Zelivon Labs covering safety architecture, database security, and lightweight AI design.",
  });
  const posts = sortedPosts();

  return (
    <div className="grid-backdrop" style={{ paddingBottom: 96 }}>
      <div className="container">
        <header className="page-head">
          <span className="eyebrow section-index">Engineering Journal</span>
          <h1>Lab notes from Zelivon Labs</h1>
          <p className="lead">
            Detailed engineering notes explaining how Zelivon Labs designs, secures, and optimizes its software products—covering safety boundaries, database permissions, and lightweight system architecture. Every metric and implementation detail here comes directly from our public repositories.
          </p>
        </header>
        {posts.length ? <PostList posts={posts} /> : <p className="empty">No entries yet.</p>}
      </div>
    </div>
  );
}
