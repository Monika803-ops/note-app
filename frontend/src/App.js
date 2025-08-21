import { useEffect, useState } from "react";
import { getNotes, updateNote } from "./api/noteApi";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch all notes
  const fetchNotes = async () => {
    try {
      const { data } = await getNotes();
      setNotes(data.items || data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add note
  const handleAdd = (note) => setNotes([note, ...notes]);

  // Delete note
  const handleDelete = (id) => setNotes(notes.filter((n) => n._id !== id));

  // Edit note
  const handleEdit = (note) => setEditNote(note);

  // Update note
  const handleUpdate = (updatedNote) => {
    setNotes(notes.map((n) => (n._id === updatedNote._id ? updatedNote : n)));
    setEditNote(null);
  };

  // Toggle pinned
  const handleTogglePinned = async (note) => {
    try {
      const { data } = await updateNote(note._id, { ...note, pinned: !note.pinned });
      handleUpdate(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle archived
  const handleToggleArchive = async (note) => {
    try {
      const { data } = await updateNote(note._id, { ...note, archived: !note.archived });
      handleUpdate(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Search notes
  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1> Note App</h1>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <NoteForm onAdd={handleAdd} editNote={editNote} onUpdate={handleUpdate} />

      <NoteList
        notes={filteredNotes}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onTogglePinned={handleTogglePinned}
        onToggleArchive={handleToggleArchive}
      />
    </div>
  );
}

export default App;
