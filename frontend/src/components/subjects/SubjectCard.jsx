import { Edit, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

function SubjectCard({ subject, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-ink-200 bg-ink-100/40 backdrop-blur-xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-ink-300 hover:bg-ink-100/60"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full ring-2 ring-offset-2 ring-offset-ink-100"
            style={{ background: subject.color, boxShadow: `0 0 0 2px ${subject.color}` }}
          />
          <h3 className="truncate text-base font-semibold text-ink-800">
            {subject.name}
          </h3>
        </div>

        <span className="shrink-0 rounded-full border border-ink-300 bg-ink-200/60 px-2.5 py-1 text-xs font-medium text-ink-700">
          Sem {subject.semester}
        </span>
      </div>

      <div className="mt-6 flex gap-2 border-t border-ink-200 pt-4">
        <button
          onClick={onEdit}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-200/70 hover:text-ink-800"
        >
          <Edit size={16} /> Edit
        </button>
        <button
          onClick={onDelete}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-danger/10 hover:text-red-500"
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </motion.div>
  );
}

export default SubjectCard;
