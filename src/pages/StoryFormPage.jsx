import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/seedPosts';
import { addPost, updatePost } from '../store/postsSlice';

export default function StoryFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const existingPost = useSelector((state) =>
    isEditing ? state.posts.items.find((p) => p.id === id) : null
  );

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing && existingPost) {
      setTitle(existingPost.title);
      setAuthor(existingPost.author);
      setCategory(existingPost.category);
      setExcerpt(existingPost.excerpt);
      setContent(existingPost.content);
    }
  }, [isEditing, existingPost]);

  if (isEditing && !existingPost) {
    return (
      <main className="content-band">
        <div className="container-narrow">
          <div className="card-feature" style={{ textAlign: 'center', padding: '56px 32px' }}>
            <h1 className="display-sm" style={{ marginBottom: '12px' }}>
              Story not found
            </h1>
            <p className="body-md" style={{ marginBottom: '24px' }}>
              We could not find the story you wanted to edit.
            </p>
            <Link to="/" className="btn btn-primary btn-sm">
              Back to stories
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please add a title for your story.');
      return;
    }
    if (!content.trim()) {
      setError('Please write a few lines before publishing.');
      return;
    }

    setError('');
    if (isEditing) {
      dispatch(updatePost({ id, title, author, category, excerpt, content }));
      navigate(`/story/${id}`);
    } else {
      dispatch(addPost({ title, author, category, excerpt, content }));
      navigate('/');
    }
  };

  return (
    <main className="content-band">
      <div className="container-narrow">
        <div style={{ marginBottom: '24px' }}>
          <Link
            to={isEditing ? `/story/${id}` : '/'}
            className="body-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--color-ink)' }}
          >
            <ArrowLeft size={15} />
            <span>{isEditing ? 'Back to story' : 'Back to stories'}</span>
          </Link>
        </div>

        <p className="eyebrow" style={{ marginBottom: '12px' }}>
          {isEditing ? 'Revise' : 'New entry'}
        </p>
        <h1 className="display-lg" style={{ marginBottom: '32px' }}>
          {isEditing ? 'Edit your story' : 'Write a new story'}
        </h1>

        <form onSubmit={handleSubmit} className="card-feature" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {error && (
            <div
              role="alert"
              style={{
                padding: '12px 16px',
                borderRadius: '4px',
                border: '1px solid var(--color-accent-red)',
                color: 'var(--color-accent-red)',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="story-title" style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)', marginBottom: '8px' }}>
              Title
            </label>
            <input
              id="story-title"
              type="text"
              className="text-input"
              placeholder="Give your story a clear headline"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div>
              <label htmlFor="story-author" style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)', marginBottom: '8px' }}>
                Author
              </label>
              <input
                id="story-author"
                type="text"
                className="text-input"
                placeholder="Your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="story-category" style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)', marginBottom: '8px' }}>
                Topic
              </label>
              <select
                id="story-category"
                className="select-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="story-excerpt" style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)', marginBottom: '8px' }}>
              Short summary <span style={{ color: 'var(--color-mute)', fontWeight: 400 }}>(optional)</span>
            </label>
            <input
              id="story-excerpt"
              type="text"
              className="text-input"
              placeholder="One or two sentences shown on the home page"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="story-content" style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)', marginBottom: '8px' }}>
              Story
            </label>
            <textarea
              id="story-content"
              className="textarea-input"
              placeholder="Start writing here. Leave a blank line between paragraphs."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '8px' }}>
            <Link to={isEditing ? `/story/${id}` : '/'} className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save changes' : 'Publish story'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
