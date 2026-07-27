import { AlertTriangle, RotateCw } from "lucide-react";
import { motion } from "framer-motion";

function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this data. Please try again.",
  onRetry,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-danger/20 bg-danger/5 px-6 py-14 sm:py-20 text-center"
    >
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-danger/25 bg-danger/10">
        <AlertTriangle size={24} className="text-red-500" />
      </div>

      <h3 className="text-base font-semibold text-ink-800">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-[24rem] text-sm text-ink-500">{description}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50"
        >
          <RotateCw size={15} />
          Try again
        </button>
      )}
    </motion.div>
  );
}

export default ErrorState;
