import {
  FieldLabel,
  FieldMessages,
  getDescribedBy,
  inputClasses,
} from "./InputField";

export default function TextareaField({
  id,
  label,
  error,
  hint,
  required = false,
  className = "",
  rows = 3,
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={getDescribedBy(id, error, hint)}
        className={`${inputClasses(Boolean(error))} resize-y`}
        {...props}
      />
      <FieldMessages id={id} error={error} hint={hint} />
    </div>
  );
}
