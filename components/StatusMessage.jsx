
export default function StatusMessage({ message, onRetry }) {
  return (
    <div className="status-message">
      <p>{message}</p>

      {onRetry && (
        <button onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
