import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, NotebookPen } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import StudySessionCard from "../../components/studySessions/StudySessionCard";
import StudySessionModal from "../../components/studySessions/StudySessionModal";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { CardGridSkeleton } from "../../components/common/Skeleton";

import {
  getStudySessions,
  deleteStudySession,
} from "../../services/studySessionService";

function StudySessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  const fetchSessions = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getStudySessions();
      setSessions(res.data.sessions);
    } catch {
      setError(true);
      toast.error("Failed to load study sessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteStudySession(id);
      toast.success("Study Session deleted");
      fetchSessions();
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
              Study Sessions
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              Track your daily study sessions.
            </p>
          </div>

          <Button
            variant="primary"
            className="sm:w-auto"
            onClick={() => {
              setSelectedSession(null);
              setOpen(true);
            }}
          >
            <Plus size={17} />
            Add Session
          </Button>
        </div>

        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState onRetry={fetchSessions} />
        ) : sessions.length === 0 ? (
          <EmptyState
            icon={NotebookPen}
            title="No study sessions found"
            description="Log a session to start tracking your study hours."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedSession(null);
                  setOpen(true);
                }}
              >
                <Plus size={16} />
                Add Session
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sessions.map((session) => (
              <StudySessionCard
                key={session._id}
                session={session}
                onEdit={() => {
                  setSelectedSession(session);
                  setOpen(true);
                }}
                onDelete={() => handleDelete(session._id)}
              />
            ))}
          </div>
        )}

        <StudySessionModal
          open={open}
          onClose={() => setOpen(false)}
          session={selectedSession}
          refresh={fetchSessions}
        />
      </div>
    </DashboardLayout>
  );
}

export default StudySessions;
