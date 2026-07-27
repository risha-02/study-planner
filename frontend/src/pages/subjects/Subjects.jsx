import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, BookOpen } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import SubjectCard from "../../components/subjects/SubjectCard";
import SubjectModal from "../../components/subjects/SubjectModal";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { CardGridSkeleton } from "../../components/common/Skeleton";

import { getSubjects, deleteSubject } from "../../services/subjectService";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const fetchSubjects = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getSubjects();
      setSubjects(res.data.subjects);
    } catch {
      setError(true);
      toast.error("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteSubject(id);
      toast.success("Subject deleted");
      fetchSubjects();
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
              Subjects
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              Manage your study subjects.
            </p>
          </div>

          <Button
            variant="primary"
            className="sm:w-auto"
            onClick={() => {
              setSelectedSubject(null);
              setOpen(true);
            }}
          >
            <Plus size={17} />
            Add Subject
          </Button>
        </div>

        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState onRetry={fetchSubjects} />
        ) : subjects.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No subjects yet"
            description="Add your first subject to start organizing your semester."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedSubject(null);
                  setOpen(true);
                }}
              >
                <Plus size={16} />
                Add Subject
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject._id}
                subject={subject}
                onEdit={() => {
                  setSelectedSubject(subject);
                  setOpen(true);
                }}
                onDelete={() => handleDelete(subject._id)}
              />
            ))}
          </div>
        )}

        <SubjectModal
          open={open}
          onClose={() => setOpen(false)}
          subject={selectedSubject}
          refresh={fetchSubjects}
        />
      </div>
    </DashboardLayout>
  );
}

export default Subjects;
