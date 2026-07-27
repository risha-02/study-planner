import { Edit, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

function NoteCard({ note, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-ink-200 bg-ink-100/40 backdrop-blur-xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-ink-300 hover:bg-ink-100/60"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="truncate text-base font-semibold text-ink-800">
          {note.title}
        </h3>

        {note.subject && (
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-white"
            style={{ background: note.subject.color }}
          >
            {note.subject.name}
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-500">
        {note.content}
      </p>

      <div className="mt-5 flex justify-end gap-2 border-t border-ink-200 pt-4">
        <button
          onClick={onEdit}
          className="rounded-lg p-2 text-ink-600 transition-colors hover:bg-ink-200/70 hover:text-ink-800"
        >
          <Edit size={16} />
        </button>
        <button
          onClick={onDelete}
          className="rounded-lg p-2 text-ink-600 transition-colors hover:bg-danger/10 hover:text-red-500"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
}

export default NoteCard;
