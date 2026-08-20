import { forwardRef } from 'react';

/**
 * Reusable Textarea component with label, error, and optional character count.
 */
const Textarea = forwardRef(function Textarea(
  { label, error, hint, maxLength, className = '', value, ...props },
  ref,
) {
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        value={value}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none ${
          error ? 'border-red-300 focus:ring-red-300/30 focus:border-red-400' : 'border-gray-200'
        } ${className}`}
        maxLength={maxLength}
        {...props}
      />
      <div className="flex justify-between items-center">
        <div>
          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
          {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
        </div>
        {maxLength && (
          <span className={`text-xs ${currentLength >= maxLength * 0.9 ? 'text-amber-500' : 'text-gray-400'}`}>
            {currentLength}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
});

export default Textarea;
