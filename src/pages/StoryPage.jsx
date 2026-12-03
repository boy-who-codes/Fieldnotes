import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Bookmark, Pencil, Trash2 } from 'lucide-react';
import { deletePost, toggleSaved } from '../store/postsSlice';
import { estimateReadingTime, formatDate } from '../utils/format';
import ConfirmModal from '../components/ConfirmModal';

export default function StoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const post = useSelector((state) => state.posts.items.find((p) => p.id === id));

  if (!post) {
    return (
      <main className="content-band">
        <div className="container-narrow">
          <div className="card-feature" style={{ textAlign: 'center', padding: '56px 32px' }}>
            <p className="eyebrow-sm" style={{ marginBottom: '12px' }}>
              Missing page
            </p>
            <h1 className="display-md" style={{ marginBottom: '12px' }}>
              We could not find that story.
            </h1>
            <p className="body-md" style={{ marginBottom: '24px' }}>
              It may have been removed or the link might be spelled differently.
            </p>
            <Link to="/" className="btn btn-primary btn-sm">
              Back to stories
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  const handleDelete = () => {
    dispatch(deletePost(post.id));
    setConfirmOpen(false);
    navigate('/');
  };

  return (
    <main className="content-band">
      <article className="container-narrow">
        <div style={{ marginBottom: '32px' }}>
          <Link
            to="/"
            className="body-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--color-ink)' }}
          >
            <ArrowLeft size={15} />
            <span>Back to stories</span>
          </Link>
        </div>

        <header style={{ paddingBottom: '32px', borderBottom: '1px solid var(--color-hairline)', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <span className="badge-info-soft">{post.category}</span>
            <span className="caption-mono">
              {formatDate(post.createdAt)} · {estimateReadingTime(post.content)}
            </span>
          </div>

          <h1 className="display-xl" style={{ marginBottom: '20px' }}>
            {post.title}
          </h1>

          <p className="body-lg" style={{ marginTop: 0, marginBottom: '28px', color: 'var(--color-body-mid)' }}>
            {post.excerpt}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)' }}>
                By {post.author}
              </div>
              {post.updatedAt && (
                <div className="caption-mono">Updated {formatDate(post.updatedAt)}</div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => dispatch(toggleSaved(post.id))}
              >
                <Bookmark size={14} fill={post.saved ? 'currentColor' : 'none'} />
                <span>{post.saved ? 'Saved' : 'Save'}</span>
              </button>
              <Link to={`/edit/${post.id}`} className="btn btn-secondary btn-sm">
                <Pencil size={14} />
                <span>Edit</span>
              </Link>
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              style={{
                margin: 0,
                fontSize: '18px',
                lineHeight: '30px',
                letterSpacing: '-0.16px',
                color: 'var(--color-body)',
                whiteSpace: 'pre-line',
              }}
            >
              {para}
            </p>
          ))}
        </div>
      </article>

      <ConfirmModal
        open={confirmOpen}
        title="Delete this story?"
        message="Once deleted, this story will be removed from your reading list."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </main>
  );
}
