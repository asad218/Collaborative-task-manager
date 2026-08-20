import Button from './Button.jsx';

/**
 * Reusable EmptyState component for when there is no data to display.
 * Supports an icon, title, description, and optional CTA button.
 */
function EmptyState({ icon, title, description, actionLabel, onAction, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200 px-8 text-center ${className}`}
    >
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-gray-500 text-sm max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
