import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { createTask, updateTask } from "../../services/taskService";
import { getSubjects } from "../../services/subjectService";

const fieldClass =
  "w-full rounded-xl border border-ink-200 bg-ink-50/60 p-3 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-500 focus:border-primary/50 focus:ring-2 focus:ring-primary/15";

function TaskModal({ open, onClose, task, refresh }) {
  const [subjects, setSubjects] = useState([]);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    getSubjects().then((res) => setSubjects(res.data.subjects));
  }, []);

  useEffect(() => {
    if (task) {
      reset({
        ...task,
        subject: task.subject?._id,
        dueDate: task.dueDate?.split("T")[0],
      });
    } else {
      reset({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        semester: "",
        dueDate: "",
        subject: "",
      });
    }
  }, [task, reset]);

  const onSubmit = async (data) => {
    try {
      if (task) {
        await updateTask(task._id, data);
        toast.success("Task Updated");
      } else {
        await createTask(data);
        toast.success("Task Created");
      }

      refresh();
      onClose();
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.form
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-[32rem] max-h-[90vh] overflow-y-auto rounded-2xl border border-ink-200 bg-white p-6 sm:p-7 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink-900">
                {task ? "Edit Task" : "Add Task"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-ink-500 transition-colors hover:bg-ink-200 hover:text-ink-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                {...register("title")}
                placeholder="Task Title"
                className={fieldClass}
              />

              <textarea
                {...register("description")}
                rows="4"
                placeholder="Description"
                className={fieldClass}
              />

              <select {...register("subject")} className={fieldClass}>
                <option value="">Select Subject</option>
                {subjects.map((sub) => (
                  <option key={sub._id} value={sub._id}>
                    {sub.name}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-4">
                <select {...register("priority")} className={fieldClass}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <select {...register("status")} className={fieldClass}>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>

              <input type="date" {...register("dueDate")} className={fieldClass} />
            </div>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-ink-300 bg-ink-200/60 py-2.5 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-200"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 rounded-xl bg-gradient-to-r from-primary to-primary-2 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:brightness-110 active:scale-[0.98]"
              >
                Save
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default TaskModal;
