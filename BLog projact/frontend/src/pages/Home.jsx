import React, { useState, useEffect } from 'react';
import { blogService } from '../Services/blogService';
import './BlogList.css';

export const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const data = await blogService.getAllBlogs();
      setBlogs(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading blogs...</div>;

  return (
    <div className="home-container">
      <h1>Blog Management System</h1>
      {error && <div className="error-message">{error}</div>}

      {blogs.length === 0 ? (
        <div className="no-blogs">
          <p>No blogs available yet. <a href="/create">Create one!</a></p>
        </div>
      ) : (
        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div key={blog._id} className="blog-card">
              {blog.imagePath && (
                <img
                  src={`http://localhost:5001${blog.imagePath}`}
                  alt={blog.title}
                  className="blog-image"
                />
              )}
              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p className="blog-excerpt">
                  {blog.content.substring(0, 100)}...
                </p>
                <p className="blog-author">By {blog.author.name}</p>
                <p className="blog-date">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>
                <a href={`/blog/${blog._id}`} className="read-more">
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
