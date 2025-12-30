import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { blogService } from '../Services/blogService';
import './BlogDetail.css';

export const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useContext(AuthContext);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ title: '', content: '', image: null });

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const data = await blogService.getBlogById(id);
      setBlog(data);
      setEditData({ title: data.title, content: data.content, image: null });
    } catch (err) {
      setError(err.message || 'Failed to fetch blog');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await blogService.deleteBlog(id);
        navigate('/');
      } catch (err) {
        setError(err.message || 'Failed to delete blog');
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('title', editData.title);
      data.append('content', editData.content);
      if (editData.image) {
        data.append('image', editData.image);
      }

      const updated = await blogService.updateBlog(id, data);
      setBlog(updated.blog);
      setIsEditing(false);
    } catch (err) {
      setError(err.message || 'Failed to update blog');
    }
  };

  if (loading) return <div className="loading">Loading blog...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!blog) return <div>Blog not found</div>;

  const isAuthor = isAuthenticated && user && user.id === blog.author._id;

  return (
    <div className="blog-detail-container">
      <div className="blog-detail-card">
        {!isEditing ? (
          <>
            {blog.imagePath && (
              <img
                src={`http://localhost:5001${blog.imagePath}`}
                alt={blog.title}
                className="blog-detail-image"
              />
            )}
            <h1>{blog.title}</h1>
            <div className="blog-meta">
              <span>By {blog.author.name}</span>
              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="blog-content">
              <p>{blog.content}</p>
            </div>

            {isAuthor && (
              <div className="blog-actions">
                <button
                  className="btn-edit"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            )}
          </>
        ) : (
          <form onSubmit={handleUpdate} className="edit-form">
            <h2>Edit Blog</h2>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea
                rows="8"
                value={editData.content}
                onChange={(e) =>
                  setEditData({ ...editData, content: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setEditData({ ...editData, image: e.target.files[0] })
                }
              />
            </div>
            <div className="edit-actions">
              <button type="submit" className="btn-save">
                Save Changes
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <button className="btn-back" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    </div>
  );
};
