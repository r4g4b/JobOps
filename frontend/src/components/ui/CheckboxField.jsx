export default function CheckboxField({
  id,
  name,
  label,
  description,
  error,
  checked,
  onChange,
  children,
  className = "",
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300"
      >
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 accent-brand focus:ring-2 focus:ring-brand/40 dark:border-gray-600 dark:bg-gray-950"
        />
        <span className="min-w-0">
          {label && (
            <span className="block font-semibold text-gray-900 dark:text-gray-100">
              {label}
            </span>
          )}
          {description && (
            <span className="mt-0.5 block text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {description}
            </span>
          )}
          {children}
        </span>
      </label>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 pl-7 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
