import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, FileText } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import NoteCard from "../../components/notes/NoteCard";
import NoteModal from "../../components/notes/NoteModal";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import { CardGridSkeleton } from "../../components/common/Skeleton";

import { getNotes, deleteNote } from "../../services/noteService";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getNotes();
      setNotes(res.data.notes);
    } catch {
      setError(true);
      toast.error("Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      toast.success("Note deleted");
      fetchNotes();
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
              Notes
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              Organize all your study notes.
            </p>
          </div>

          <Button
            variant="primary"
            className="sm:w-auto"
            onClick={() => {
              setSelectedNote(null);
              setOpen(true);
            }}
          >
            <Plus size={17} />
            Add Note
          </Button>
        </div>

        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState onRetry={fetchNotes} />
        ) : notes.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No notes found"
            description="Capture your first note to keep key ideas close at hand."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedNote(null);
                  setOpen(true);
                }}
              >
                <Plus size={16} />
                Add Note
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={() => {
                  setSelectedNote(note);
                  setOpen(true);
                }}
                onDelete={() => handleDelete(note._id)}
              />
            ))}
          </div>
        )}

        <NoteModal
          open={open}
          onClose={() => setOpen(false)}
          note={selectedNote}
          refresh={fetchNotes}
        />
      </div>
    </DashboardLayout>
  );
}

export default Notes;
