import clsx from "clsx";

const variants = {
  primary: "bg-primary/10 text-primary border-primary/20",
  success: "bg-success/10 text-emerald-600 border-success/25",
  warning: "bg-warning/10 text-amber-600 border-warning/25",
  danger: "bg-danger/10 text-red-500 border-danger/25",
  neutral: "bg-ink-100 text-ink-600 border-ink-200",
};

function Badge({ children, variant = "primary" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium",
        variants[variant]
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
