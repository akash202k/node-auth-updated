import React, { useState, useEffect } from 'react';
import { Note } from '../types';
import { notesAPI } from '../utils/api';
import NoteCard from './NoteCard';
import NoteForm from './NoteForm';
import ConfirmationDialog from './ConfirmationDialog';
import UserProfile from './UserProfile';

interface NotesListProps {
  onLogout: () => void;
}

const NotesList: React.FC<NotesListProps> = ({ onLogout }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);
  const [showEditConfirm, setShowEditConfirm] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await notesAPI.getNotes();
      if (response.success && response.data) {
        setNotes(response.data.notes);
      } else {
        setError(response.message || 'Failed to fetch notes');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch notes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateNote = async (data: { title: string; content: string }) => {
    try {
      const response = await notesAPI.createNote(data);
      if (response.success && response.data) {
        setNotes([response.data.note, ...notes]);
        setShowForm(false);
      } else {
        throw new Error(response.message || 'Failed to create note');
      }
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create note');
    }
  };

  const handleUpdateNote = async (data: { title: string; content: string }) => {
    if (!editingNote) return;

    try {
      const response = await notesAPI.updateNote(editingNote.id, data);
      if (response.success && response.data) {
        setNotes(notes.map(note =>
          note.id === editingNote.id ? response.data!.note : note
        ));
        setEditingNote(null);
        setShowForm(false);
      } else {
        throw new Error(response.message || 'Failed to update note');
      }
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to update note');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      setDeletingNoteId(noteId);
      const response = await notesAPI.deleteNote(noteId);
      if (response.success) {
        setNotes(notes.filter(note => note.id !== noteId));
      } else {
        throw new Error(response.message || 'Failed to delete note');
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete note');
    } finally {
      setDeletingNoteId(null);
    }
  };

  const handleEditNote = (note: Note) => {
    setNoteToEdit(note);
    setShowEditConfirm(true);
  };

  const handleEditConfirm = () => {
    if (noteToEdit) {
      console.log('Setting editing note:', noteToEdit);
      setEditingNote(noteToEdit);
      setShowForm(true);
      setNoteToEdit(null);
      setShowEditConfirm(false);
    }
  };

  const handleEditCancel = () => {
    setNoteToEdit(null);
    setShowEditConfirm(false);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">My Notes</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                New Note
              </button>
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Note Form */}
        {showForm && (
          <div className="mb-8">
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4">
              <p className="text-sm text-blue-700">
                {editingNote ? `Editing: "${editingNote.title}"` : 'Creating new note'}
              </p>
            </div>
            <NoteForm
              onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
              onCancel={handleCancelForm}
              initialData={editingNote ? { title: editingNote.title, content: editingNote.content } : undefined}
            />
          </div>
        )}

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notes yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first note!</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
            >
              Create Note
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
                isDeleting={deletingNoteId === note.id}
              />
            ))}
          </div>
        )}
      </main>

      {/* Confirmation Dialogs */}
      <ConfirmationDialog
        isOpen={showEditConfirm}
        title="Edit Note"
        message={`Are you sure you want to edit "${noteToEdit?.title}"?`}
        confirmText="Edit"
        cancelText="Cancel"
        onConfirm={handleEditConfirm}
        onCancel={handleEditCancel}
        type="info"
      />
    </div>
  );
};

export default NotesList;
