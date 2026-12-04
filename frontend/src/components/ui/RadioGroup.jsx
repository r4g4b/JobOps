export default function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  inline = false,
  error,
  className = "",
}) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 block text-sm font-semibold text-gray-900 dark:text-gray-100">
        {legend}
      </legend>
      <div
        className={
          inline
            ? "flex flex-wrap items-center gap-4 sm:gap-6"
            : "flex flex-col gap-2"
        }
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 border-gray-300 accent-brand focus:ring-2 focus:ring-brand/40 dark:border-gray-600 dark:bg-gray-950"
            />
            {option.label}
          </label>
        ))}
      </div>
      {error && (
        <p
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}
