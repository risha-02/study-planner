import { motion } from "framer-motion";
import clsx from "clsx";

function Card({ children, className, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={hover ? { y: -3 } : undefined}
      className={clsx(
        "rounded-2xl border border-ink-200 bg-white",
        "shadow-[0_4px_20px_rgba(15,23,42,0.05)]",
        "p-5 sm:p-6",
        hover &&
          "transition-all duration-300 hover:border-primary/25 hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export default Card;
