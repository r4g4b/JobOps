import Card from "./Card";

export default function FormSection({
  title,
  description,
  actions,
  children,
  className = "",
}) {
  return (
    <Card className={`p-4 sm:p-6 ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      <div className="mt-6">{children}</div>
    </Card>
  );
}
