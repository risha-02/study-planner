import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, CalendarDays } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import ExamCard from "../../components/exams/ExamCard";
import ExamModal from "../../components/exams/ExamModal";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { CardGridSkeleton } from "../../components/common/Skeleton";

import { getExams, deleteExam } from "../../services/examService";

function Exams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  const fetchExams = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getExams();
      setExams(res.data.exams);
    } catch {
      setError(true);
      toast.error("Failed to load exams");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteExam(id);
      toast.success("Exam deleted");
      fetchExams();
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
              Exams
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              Manage your upcoming exams.
            </p>
          </div>

          <Button
            variant="primary"
            className="sm:w-auto"
            onClick={() => {
              setSelectedExam(null);
              setOpen(true);
            }}
          >
            <Plus size={17} />
            Add Exam
          </Button>
        </div>

        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState onRetry={fetchExams} />
        ) : exams.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No exams found"
            description="Add an exam to keep track of dates, times and marks."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedExam(null);
                  setOpen(true);
                }}
              >
                <Plus size={16} />
                Add Exam
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {exams.map((exam) => (
              <ExamCard
                key={exam._id}
                exam={exam}
                onEdit={() => {
                  setSelectedExam(exam);
                  setOpen(true);
                }}
                onDelete={() => handleDelete(exam._id)}
              />
            ))}
          </div>
        )}

        <ExamModal
          open={open}
          onClose={() => setOpen(false)}
          exam={selectedExam}
          refresh={fetchExams}
        />
      </div>
    </DashboardLayout>
  );
}

export default Exams;
