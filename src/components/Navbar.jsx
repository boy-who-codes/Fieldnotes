import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X } from 'lucide-react';
import { setOnlySaved, setSelectedCategory } from '../store/postsSlice';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const savedCount = useSelector((state) => state.posts.items.filter((p) => p.saved).length);
  const onlySaved = useSelector((state) => state.posts.onlySaved);

  const handleAllStories = () => {
    dispatch(setOnlySaved(false));
    dispatch(setSelectedCategory('All'));
    setMenuOpen(false);
  };

  const handleSavedClick = () => {
    dispatch(setOnlySaved(true));
    dispatch(setSelectedCategory('All'));
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="nav-bar">
      <div className="container nav-inner" style={{ position: 'relative' }}>
        <Link to="/" className="wordmark" onClick={handleAllStories}>
          <span
            style={{
              display: 'inline-block',
              width: 10,
              height: 10,
              borderRadius: '2px',
              backgroundColor: 'var(--color-primary)',
            }}
          />
          <span>Fieldnotes</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main">
          <NavLink
            to="/"
            onClick={handleAllStories}
            className={({ isActive }) => `nav-link ${isActive && !onlySaved ? 'active' : ''}`}
          >
            Stories
          </NavLink>
          <button
            type="button"
            onClick={handleSavedClick}
            className={`nav-link ${onlySaved ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            Saved ({savedCount})
          </button>
          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/write" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
            Write a story
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
