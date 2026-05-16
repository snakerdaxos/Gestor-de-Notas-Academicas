interface FeedbackAlertProps {
  message: string;
  onClose?: () => void;
}

export function FeedbackAlert({ message, onClose }: FeedbackAlertProps) {
  if (!message) return null;

  return (
    <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-amber-300/50 bg-amber-300/15 p-3 text-sm text-amber-50">
      <p>{message}</p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-amber-200/50 px-2 py-1 text-xs font-semibold hover:bg-amber-300/20"
        >
          Cerrar
        </button>
      )}
    </div>
  );
}
