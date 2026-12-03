import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/seedPosts';
import { setOnlySaved, setSearchQuery, setSelectedCategory } from '../store/postsSlice';
import PostCard from '../components/PostCard';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, selectedCategory, searchQuery, onlySaved } = useSelector((state) => state.posts);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((post) => {
      if (onlySaved && !post.saved) return false;
      if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q)
      );
    });
  }, [items, selectedCategory, searchQuery, onlySaved]);

  const showFeatured =
    selectedCategory === 'All' && !searchQuery.trim() && !onlySaved && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = items.filter((p) => p.category === cat.id).length;
    }
    return counts;
  }, [items]);

  const handleCategoryClick = (categoryId) => {
    dispatch(setOnlySaved(false));
    dispatch(setSelectedCategory(selectedCategory === categoryId ? 'All' : categoryId));
  };

  const resetFilters = () => {
    dispatch(setSelectedCategory('All'));
    dispatch(setSearchQuery(''));
    dispatch(setOnlySaved(false));
  };

  return (
    <main>
      <section className="hero-band">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: '16px' }}>
            Journal &amp; Essays
          </p>
          <h1 className="display-xxl" style={{ maxWidth: '14ch', marginBottom: '24px' }}>
            Stories worth taking your time with.
          </h1>
          <p className="body-lg" style={{ maxWidth: '42ch', marginTop: 0, marginBottom: '32px' }}>
            Short essays, travel notes, and everyday observations written by students and friends.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link to="/write" className="btn btn-primary">
              Write a story
            </Link>
            <a href="#stories" className="btn btn-secondary">
              Read latest
            </a>
          </div>
        </div>
      </section>

      <section className="content-band" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '24px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p className="eyebrow-sm" style={{ marginBottom: '8px' }}>
                Topics
              </p>
              <h2 className="display-sm">Browse by subject</h2>
            </div>
            {(selectedCategory !== 'All' || onlySaved || searchQuery) && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
                Show all stories
              </button>
            )}
          </div>

          <div className="category-grid">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`category-card ${cat.cardClass} ${isActive ? 'active' : ''}`}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: 500, letterSpacing: '0.6px', textTransform: 'uppercase', opacity: 0.9 }}>
                      {categoryCounts[cat.id]} {categoryCounts[cat.id] === 1 ? 'story' : 'stories'}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 500, lineHeight: '31.2px', marginBottom: '4px' }}>
                      {cat.label}
                    </div>
                    <div style={{ fontSize: '14px', lineHeight: '20px', opacity: 0.9 }}>
                      {cat.blurb}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="stories" className="content-band">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '32px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p className="eyebrow-sm" style={{ marginBottom: '8px' }}>
                {onlySaved ? 'Reading list' : selectedCategory === 'All' ? 'All stories' : selectedCategory}
              </p>
              <h2 className="display-lg">
                {onlySaved
                  ? 'Saved for later'
                  : selectedCategory === 'All'
                  ? 'Recent writing'
                  : `${selectedCategory} stories`}
              </h2>
            </div>

            <div style={{ position: 'relative', width: '100%', maxWidth: '320px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-mute)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="search"
                className="text-input"
                style={{ paddingLeft: '40px', paddingRight: searchQuery ? '36px' : '16px' }}
                placeholder="Search stories or authors..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                aria-label="Search stories"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => dispatch(setSearchQuery(''))}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-mute)',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'inline-flex',
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {featuredPost && (
            <div style={{ marginBottom: '32px' }}>
              <PostCard post={featuredPost} featured />
            </div>
          )}

          {gridPosts.length > 0 ? (
            <div className="posts-grid">
              {gridPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : !featuredPost ? (
            <div className="card-feature" style={{ textAlign: 'center', padding: '56px 32px' }}>
              <p className="eyebrow-sm" style={{ marginBottom: '12px' }}>
                Nothing here yet
              </p>
              <h3 className="display-sm" style={{ marginBottom: '12px' }}>
                No matching stories found
              </h3>
              <p className="body-md" style={{ maxWidth: '42ch', margin: '0 auto 24px' }}>
                Try another topic, clear your search, or write a new piece of your own.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
                  Reset filters
                </button>
                <Link to="/write" className="btn btn-primary btn-sm">
                  Write a story
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
