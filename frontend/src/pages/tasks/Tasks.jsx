import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, CheckSquare } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import TaskCard from "../../components/tasks/TaskCard";
import TaskModal from "../../components/tasks/TaskModal";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { CardGridSkeleton } from "../../components/common/Skeleton";

import { getTasks, deleteTask } from "../../services/taskService";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getTasks();
      setTasks(res.data.tasks);
    } catch {
      setError(true);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
              Tasks
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              Manage your daily study tasks.
            </p>
          </div>

          <Button
            variant="primary"
            className="sm:w-auto"
            onClick={() => {
              setSelectedTask(null);
              setOpen(true);
            }}
          >
            <Plus size={17} />
            Add Task
          </Button>
        </div>

        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState onRetry={fetchTasks} />
        ) : tasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="No tasks yet"
            description="Create your first task to start tracking your study to-dos."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedTask(null);
                  setOpen(true);
                }}
              >
                <Plus size={16} />
                Add Task
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={() => {
                  setSelectedTask(task);
                  setOpen(true);
                }}
                onDelete={() => handleDelete(task._id)}
              />
            ))}
          </div>
        )}

        <TaskModal
          open={open}
          onClose={() => setOpen(false)}
          task={selectedTask}
          refresh={fetchTasks}
        />
      </div>
    </DashboardLayout>
  );
}

export default Tasks;
