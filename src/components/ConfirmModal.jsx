export default function ConfirmModal({ open, title, message, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <p className="eyebrow-sm" style={{ marginBottom: '12px' }}>
          Confirm
        </p>
        <h2 id="modal-title" className="display-sm" style={{ marginBottom: '12px' }}>
          {title}
        </h2>
        <p className="body-md" style={{ marginTop: 0, marginBottom: '24px' }}>
          {message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ backgroundColor: 'var(--color-accent-red)' }}
            onClick={onConfirm}
          >
            Delete story
          </button>
        </div>
      </div>
    </div>
  );
}
