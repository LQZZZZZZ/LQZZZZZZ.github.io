import type { Metadata } from "next";
import NewsList from "../NewsList";
import { sortedNewsItems } from "../news-data";
import "../home.css";

export const metadata: Metadata = {
  title: "News · Qizhe Li",
  description: "All news and updates from Qizhe Li, from newest to oldest.",
};

export default function NewsPage() {
  return (
    <main>
      <section className="section page-section" aria-labelledby="all-news-title">
        <div className="section-heading">
          <h1 id="all-news-title">🔥 News</h1>
          <p>All updates, from newest to oldest.</p>
        </div>
        <NewsList items={sortedNewsItems} />
      </section>
      <footer><span>© 2026 Qizhe Li</span><a href="/">Back to homepage</a></footer>
    </main>
  );
}
