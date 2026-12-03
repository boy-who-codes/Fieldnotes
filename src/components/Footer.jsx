import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-ink)' }}>Fieldnotes</span>
            <span>A quiet place for everyday essays and notes.</span>
          </div>
          <span style={{ fontSize: '13px', color: 'var(--color-mute)' }}>
            Designed for Fullstack Web Development Project (CSE-1)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <Link to="/" className="nav-link">
            Stories
          </Link>
          <Link to="/write" className="nav-link">
            Write a story
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
