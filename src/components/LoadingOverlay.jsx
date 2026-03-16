export default function LoadingOverlay({ show, label = 'Loading...' }) {
  if (!show) return null
  return (
    <div className="loadingOverlay" role="status" aria-live="polite">
      <div className="loadingCard">
        <div className="spinner" aria-hidden="true" />
        <div className="loadingText">{label}</div>
      </div>
    </div>
  )
}

