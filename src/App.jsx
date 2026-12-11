import { useCallback, useEffect, useRef, useState } from "react";
import { fetchPosts } from "./services/api.js";
import PostCard from "./components/PostCard.jsx";
import StatusMessage from "./components/StatusMessage.jsx";

const REFRESH_INTERVAL = 30_000;

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const requestRef = useRef(null);
  const mountedRef = useRef(true);

  const loadPosts = useCallback(async ({ quiet = false } = {}) => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    if (!quiet && posts.length === 0) setLoading(true);
    else setRefreshing(true);

    setError("");

    try {
      const data = await fetchPosts(controller.signal);
      if (!mountedRef.current) return;
      setPosts(data);
      setLastUpdated(new Date());
    } catch (err) {
      if (err.name === "AbortError" || !mountedRef.current) return;
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      if (mountedRef.current && requestRef.current === controller) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [posts.length]);

  useEffect(() => {
    mountedRef.current = true;
    loadPosts();
    const timer = window.setInterval(() => loadPosts({ quiet: true }), REFRESH_INTERVAL);

    return () => {
      mountedRef.current = false;
      window.clearInterval(timer);
      requestRef.current?.abort();
    };
  }, [loadPosts]);

  const updatedText = lastUpdated
    ? lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "Waiting for data";

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pulse home">
          <span className="brand-mark">P</span>
          <span>pulse<span className="brand-light">.api</span></span>
        </a>
        <span className="live-indicator"><span /> API CONNECTED</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LIVE REST API DASHBOARD</p>
          <h1>Your data.<br /><span>Always in sync.</span></h1>
          <p className="hero-description">
            A real API feed with automatic refresh, reliable loading states, and graceful error recovery.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => loadPosts()} disabled={loading || refreshing}>
              {refreshing ? "Refreshing…" : "↻ Refresh data"}
            </button>
            <span className="refresh-note">Auto-refresh every 30 seconds</span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="data-core"><span>API</span><strong>↔</strong><span>APP</span></div>
          <div className="visual-tag tag-top">REST · JSON</div>
          <div className="visual-tag tag-bottom">● LIVE SYNC</div>
        </div>
      </section>

      <section className="dashboard">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DATA STREAM</p>
            <h2>Latest posts <span className="count">{posts.length}</span></h2>
          </div>
          <div className="update-info">
            <span className="update-dot" />
            <span>{error ? "Update issue" : `Updated ${updatedText}`}</span>
          </div>
        </div>

        {loading ? (
          <StatusMessage type="loading" title="Connecting to API…" message="Fetching the latest records." />
        ) : error && posts.length === 0 ? (
          <StatusMessage type="error" title="Couldn't load data" message={error} onRetry={() => loadPosts()} />
        ) : (
          <>
            {error && (
              <div className="inline-error" role="alert">
                <span>{error} Showing previously loaded data.</span>
                <button onClick={() => loadPosts()}>Retry</button>
              </div>
            )}
            {posts.length === 0 ? (
              <StatusMessage type="empty" title="No records yet" message="The API returned an empty list." />
            ) : (
              <div className="posts-grid">
                {posts.slice(0, 18).map((post, index) => (
                  <PostCard key={post.id ?? index} post={post} />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <footer className="footer">
        <span>Pulse API Dashboard</span>
        <span>React · REST · Auto refresh</span>
      </footer>
    </main>
  );
}