import clsx from "clsx";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const variants = {
  primary:
    "bg-gradient-to-r from-primary to-primary-2 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:brightness-105",
  secondary:
    "bg-white text-ink-800 border border-ink-200 shadow-sm hover:bg-ink-50 hover:border-ink-300",
  danger:
    "bg-danger text-white shadow-lg shadow-danger/20 hover:bg-danger/90",
  outline:
    "bg-transparent text-ink-700 border border-ink-200 hover:bg-ink-50 hover:border-ink-300",
  ghost: "bg-transparent text-ink-500 hover:text-ink-900 hover:bg-ink-100",
};

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled = false,
  loading = false,
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.015 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        "relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200",
        "disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none",
        variants[variant],
        className
      )}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </motion.button>
  );
}

export default Button;
