import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Bookmark, ArrowRight } from 'lucide-react';
import { toggleSaved } from '../store/postsSlice';
import { estimateReadingTime, formatDate } from '../utils/format';

export default function PostCard({ post, featured = false }) {
  const dispatch = useDispatch();

  return (
    <article className={`${featured ? 'card-featured' : 'card-feature'} post-card`}>
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <span className="badge-info-soft">{post.category}</span>
          <button
            type="button"
            className={`btn-icon-circular ${post.saved ? 'saved' : ''}`}
            onClick={() => dispatch(toggleSaved(post.id))}
            aria-label={post.saved ? 'Remove from saved' : 'Save story'}
            title={post.saved ? 'Saved' : 'Save for later'}
          >
            <Bookmark size={15} fill={post.saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <Link to={`/story/${post.id}`}>
          <h3
            className={featured ? 'display-md' : 'display-xs'}
            style={{ marginBottom: '12px' }}
          >
            {post.title}
          </h3>
        </Link>

        <p className="body-md" style={{ margin: 0, color: 'var(--color-body)' }}>
          {post.excerpt}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingTop: '16px',
          borderTop: '1px solid var(--color-hairline)',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-ink)' }}>
            {post.author}
          </div>
          <div className="caption-mono">
            {formatDate(post.createdAt)} · {estimateReadingTime(post.content)}
          </div>
        </div>

        <Link to={`/story/${post.id}`} className="btn-text-arrow">
          <span>Read</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
