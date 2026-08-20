import { forwardRef } from 'react';

/**
 * Reusable Select component with label, error, and placeholder option.
 */
const Select = forwardRef(function Select(
  { label, error, hint, options = [], placeholder, className = '', ...props },
  ref,
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
          {label}
        </label>
      )}
      <select
        ref={ref}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${
          error ? 'border-red-300 focus:ring-red-300/30 focus:border-red-400' : 'border-gray-200'
        } ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
});

export default Select;
