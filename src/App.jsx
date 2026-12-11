
import React, { useEffect, useState } from 'react';
import { fetchPosts } from './services/api';
import PostCard from './components/PostCard';
import StatusMessage from './components/StatusMessage';
import './styles.css';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError('Unable to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
    const timer = setInterval(loadPosts, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="app">
      <header className="header">
        <h1>API Connected App</h1>
        <p>Live data dashboard</p>
      </header>

      <section className="content">
        {loading && <StatusMessage message="Loading data..." />}
        {error && (
          <StatusMessage
            message={error}
            onRetry={loadPosts}
          />
        )}

        {!loading && !error && (
          <div className="posts">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
