export function Card({ children, className = '', ...rest }) {
  return (
    <div
      className={`
        rounded-card bg-surface-light dark:bg-surface-card-dark
        border border-border-light dark:border-border-dark
        shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.35)]
        p-4 md:p-6
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
}