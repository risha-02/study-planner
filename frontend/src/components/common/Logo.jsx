import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

function Logo({ compact = false, dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <motion.div
        whileHover={{ scale: 1.05, rotate: -4 }}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-2 shadow-lg shadow-primary/30"
      >
        <GraduationCap size={18} className="text-white" />
      </motion.div>

      {!compact && (
        <div className="min-w-0">
          <h1 className={`text-lg font-bold tracking-tight truncate ${dark ? "text-white" : "text-ink-900"}`}>
            StudyFlow
          </h1>
        </div>
      )}
    </div>
  );
}

export default Logo;
