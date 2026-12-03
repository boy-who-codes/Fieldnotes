import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <main className="content-band">
      <div className="container-narrow">
        <p className="eyebrow" style={{ marginBottom: '12px' }}>
          About
        </p>
        <h1 className="display-xl" style={{ marginBottom: '24px' }}>
          A small corner for thoughtful writing.
        </h1>
        <p className="body-lg" style={{ marginTop: 0, marginBottom: '40px', color: 'var(--color-body-mid)' }}>
          Fieldnotes is a simple, distraction-free journal for essays, travel sketches, book notes, and everyday reflections.
        </p>

        <div className="card-dark" style={{ marginBottom: '32px' }}>
          <p className="eyebrow-sm" style={{ color: 'var(--color-mute-soft)', marginBottom: '12px' }}>
            How it works
          </p>
          <h2 className="display-sm" style={{ color: 'var(--color-on-primary)', marginBottom: '12px' }}>
            Write, edit, and keep your favourites.
          </h2>
          <p className="body-md" style={{ color: 'rgba(255,255,255,0.82)', marginTop: 0, marginBottom: '24px' }}>
            Every story you publish or bookmark stays right in your browser, so you can draft ideas, refine older pieces, and build a personal reading list anytime.
          </p>
          <Link
            to="/write"
            className="btn"
            style={{ backgroundColor: 'var(--color-canvas)', color: 'var(--color-ink)' }}
          >
            Start writing
          </Link>
        </div>
      </div>
    </main>
  );
}
