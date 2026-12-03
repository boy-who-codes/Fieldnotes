import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="content-band">
      <div className="container-narrow">
        <div className="card-feature" style={{ textAlign: 'center', padding: '64px 32px' }}>
          <p className="eyebrow-sm" style={{ marginBottom: '12px' }}>
            404
          </p>
          <h1 className="display-lg" style={{ marginBottom: '12px' }}>
            Page not found
          </h1>
          <p className="body-md" style={{ marginBottom: '24px' }}>
            The page you are looking for is not here.
          </p>
          <Link to="/" className="btn btn-primary btn-sm">
            Back to stories
          </Link>
        </div>
      </div>
    </main>
  );
}
