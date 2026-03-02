import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ApiPractice() {
  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); // start true so we can fetch immediately
  const [error, setError] = useState(null);

  const [form, setForm] = useState({ title: '', body: '' });
  const [formState, setFormState] = useState('idle'); // idle, submitting, updating
  const [editId, setEditId] = useState(null);

  // GET on mount
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((res) => setPosts(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      // update
      setFormState('updating');
      axios
        .put(`https://jsonplaceholder.typicode.com/posts/${editId}`, form)
        .then((res) => {
          setPosts((p) => p.map((x) => (x.id === editId ? res.data : x)));
          setForm({ title: '', body: '' });
          setEditId(null);
          alert('Updated successfully');
        })
        .catch((err) => alert('Update error: ' + err.message))
        .finally(() => setFormState('idle'));
    } else {
      setFormState('submitting');
      axios
        .post('https://jsonplaceholder.typicode.com/posts', form)
        .then((res) => {
          setPosts((p) => [res.data, ...p]);
          setForm({ title: '', body: '' });
          alert('Submitted successfully');
        })
        .catch((err) => alert('Submit error: ' + err.message))
        .finally(() => setFormState('idle'));
    }
  };

  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body });
    setEditId(post.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this post?')) return;
    setLoading(true);
    axios
      .delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(() => {
        setPosts((p) => p.filter((x) => x.id !== id));
        alert('Deleted successfully');
      })
      .catch((err) => alert('Delete error: ' + err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <h2>API Practice</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <div>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div>
          <textarea
            placeholder="Body"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            required
          />
        </div>
        <button
          type="submit"
          disabled={formState === 'submitting' || formState === 'updating'}
        >
          {editId
            ? formState === 'updating'
              ? 'Updating...'
              : 'Update'
            : formState === 'submitting'
            ? 'Submitting...'
            : 'Submit'}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setForm({ title: '', body: '' });
              setEditId(null);
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <table border="1" cellPadding="4" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.slice(0, 20).map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button onClick={() => handleEdit(post)}>Edit</button>{' '}
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
