import { Edit, Trash2, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Badge from "../ui/Badge";

function TaskCard({ task, onEdit, onDelete }) {
  const priorityVariant = { High: "danger", Medium: "warning", Low: "success" };
  const statusVariant = {
    Pending: "neutral",
    "In Progress": "primary",
    Completed: "success",
  };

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
            {task.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-ink-500">
            {task.description}
          </p>
        </div>

        {task.subject && (
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-white"
            style={{ background: task.subject.color }}
          >
            {task.subject.name}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
        <Badge variant={statusVariant[task.status]}>{task.status}</Badge>
        <Badge variant="neutral">
          {new Date(task.dueDate).toLocaleDateString()}
        </Badge>
      </div>

      <div className="mt-5 flex gap-2 border-t border-ink-200 pt-4">
        <IconAction onClick={onEdit} label="Edit">
          <Edit size={16} />
        </IconAction>
        <IconAction onClick={onDelete} label="Delete" tone="danger">
          <Trash2 size={16} />
        </IconAction>
        <IconAction label="Complete" tone="success">
          <CheckCircle size={16} />
        </IconAction>
      </div>
    </motion.div>
  );
}

function IconAction({ children, onClick, label, tone = "default" }) {
  const toneClasses = {
    default: "text-ink-600 hover:text-ink-800 hover:bg-ink-200/70",
    danger: "text-ink-600 hover:text-red-500 hover:bg-danger/10",
    success: "text-ink-600 hover:text-emerald-500 hover:bg-success/10",
  };

  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`flex flex-1 items-center justify-center rounded-lg py-2 transition-colors duration-150 ${toneClasses[tone]}`}
    >
      {children}
    </button>
  );
}

export default TaskCard;
