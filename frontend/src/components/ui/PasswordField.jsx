import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "../icons";
import {
  FieldLabel,
  FieldMessages,
  getDescribedBy,
  inputClasses,
} from "./InputField";

export default function PasswordField({
  id,
  label,
  error,
  hint,
  required = false,
  className = "",
  ...props
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={className}>
      {label && (
        <FieldLabel htmlFor={id} required={required}>
          {label}
        </FieldLabel>
      )}
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={getDescribedBy(id, error, hint)}
          className={`${inputClasses(Boolean(error))} pr-12`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-500 transition-colors hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40 dark:text-gray-400 dark:hover:text-gray-200"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOffIcon className="h-5 w-5" />
          ) : (
            <EyeIcon className="h-5 w-5" />
          )}
        </button>
      </div>
      <FieldMessages id={id} error={error} hint={hint} />
    </div>
  );
}
