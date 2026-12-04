export function inputClasses(hasError = false) {
  return [
    "block w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-gray-900 shadow-sm outline-none transition duration-200 placeholder:text-gray-400",
    "focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500",
    "dark:bg-gray-950 dark:text-gray-100 dark:placeholder:text-gray-500 dark:disabled:bg-gray-900",
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500"
      : "border-gray-300 focus:border-brand focus:ring-brand/20 dark:border-gray-700 dark:focus:border-blue-400",
  ].join(" ");
}

export function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-semibold text-gray-900 dark:text-gray-100"
    >
      {children}
      {required && (
        <span className="ml-1 text-red-500" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export function getDescribedBy(id, error, hint) {
  const ids = [];
  if (hint && !error) ids.push(`${id}-hint`);
  if (error) ids.push(`${id}-error`);
  return ids.length ? ids.join(" ") : undefined;
}

export function FieldMessages({ id, error, hint }) {
  return (
    <>
      {hint && !error && (
        <p
          id={`${id}-hint`}
          className="mt-1.5 text-xs leading-relaxed text-gray-500 dark:text-gray-400"
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium leading-relaxed text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </>
  );
}

export default function InputField({
  id,
  label,
  error,
  hint,
  required = false,
  className = "",
  type = "text",
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <input
        id={id}
        type={type}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={getDescribedBy(id, error, hint)}
        className={inputClasses(Boolean(error))}
        {...props}
      />
      <FieldMessages id={id} error={error} hint={hint} />
    </div>
  );
}
