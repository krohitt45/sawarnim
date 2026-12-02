import { useState, useEffect } from 'react';
import { X, Send, Trash2, Loader2, MessageSquare } from 'lucide-react';
import { api, type InquiryNoteRecord } from '../../services/apiClient';
import { useAdminAuth } from '../context/AdminAuthContext';

interface NotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiryType: 'STUDENT' | 'DEMO' | 'SCHOOL' | 'CONTACT';
  inquiryId: string;
  inquiryTitle: string;
}

export function NotesModal({
  isOpen,
  onClose,
  inquiryType,
  inquiryId,
  inquiryTitle,
}: NotesModalProps) {
  const { admin } = useAdminAuth();
  const [notes, setNotes] = useState<InquiryNoteRecord[]>([]);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadNotes = async () => {
    if (!isOpen || !inquiryId) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.getNotes(inquiryType, inquiryId);
      if (res.success && res.data) {
        setNotes(res.data);
      }
    } catch {
      setError('Could not load notes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadNotes();
      setNewNote('');
    }
  }, [isOpen, inquiryId]);

  if (!isOpen) return null;

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.addNote(inquiryType, inquiryId, newNote.trim());
      if (res.success && res.data) {
        setNotes([res.data, ...notes]);
        setNewNote('');
      } else {
        setError(res.message || 'Failed to add note.');
      }
    } catch {
      setError('Error adding note.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!confirm('Are you sure you want to delete this internal note?')) return;
    try {
      const res = await api.deleteNote(noteId);
      if (res.success) {
        setNotes(notes.filter((n) => n.id !== noteId));
      }
    } catch {
      alert('Failed to delete note.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden border border-[#E2E8F0]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0B1F4B]">Internal Notes</h3>
              <p className="text-xs text-[#64748B] truncate max-w-xs sm:max-w-md">{inquiryTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1F4B] hover:bg-[#E2E8F0] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content / Notes List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 text-[#2563EB] animate-spin" />
            </div>
          ) : notes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-[#64748B]">No internal notes recorded yet.</p>
              <p className="text-xs text-[#94A3B8] mt-1">Add details regarding calls, parent responses, or follow-up plans.</p>
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#0B1F4B]">{note.admin?.name || 'Admin'}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">
                      {note.admin?.role || 'ADMIN'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#94A3B8]">
                      {new Date(note.createdAt).toLocaleString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {(note.adminId === admin?.id || admin?.role === 'SUPER_ADMIN') && (
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-[#94A3B8] hover:text-red-600 transition p-1"
                        title="Delete note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-[#334155] whitespace-pre-wrap leading-relaxed">{note.note}</p>
              </div>
            ))
          )}
        </div>

        {/* Input Footer */}
        <form onSubmit={handleAddNote} className="p-4 border-t border-[#E2E8F0] bg-white">
          <div className="flex gap-2">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add an internal note or communication update..."
              rows={2}
              className="flex-1 rounded-xl border border-[#CBD5E1] p-3 text-sm text-[#0B1F4B] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-hidden resize-none"
            />
            <button
              type="submit"
              disabled={submitting || !newNote.trim()}
              className="px-4 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white rounded-xl font-medium text-sm flex items-center justify-center transition self-end h-10 gap-1.5"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Post</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
