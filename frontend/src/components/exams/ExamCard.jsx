import { Edit, Trash2, CalendarDays, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";
import Badge from "../ui/Badge";

function ExamCard({ exam, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-ink-200 bg-ink-100/40 backdrop-blur-xl p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-ink-300 hover:bg-ink-100/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-ink-800">
            {exam.examName}
          </h3>
          <p className="mt-1 truncate text-sm text-ink-500">
            {exam.location || "No location set"}
          </p>
        </div>

        {exam.subject && (
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-white"
            style={{ background: exam.subject.color }}
          >
            {exam.subject.name}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <Badge variant="neutral">
          <CalendarDays size={12} className="mr-1 inline" />
          {new Date(exam.examDate).toLocaleDateString()}
        </Badge>
        <Badge variant="neutral">
          <Clock size={12} className="mr-1 inline" />
          {exam.examTime}
        </Badge>
        <Badge variant="primary">
          <Award size={12} className="mr-1 inline" />
          {exam.totalMarks} Marks
        </Badge>
      </div>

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

export default ExamCard;
