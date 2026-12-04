export default function Card({
  as: Component = "section",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
