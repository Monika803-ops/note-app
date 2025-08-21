// frontend/src/components/NoteForm.js
import { useState, useEffect } from "react";
import { createNote, updateNote } from "../api/noteApi";

export default function NoteForm({ onAdd, editNote, onUpdate }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("General");

  // Fill form when editing a note
  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title || "");
      setContent(editNote.content || "");
      setTags((editNote.tags || []).join(", "));
      setCategory(editNote.category || "General");
    }
  }, [editNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const noteData = {
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      category,
    };

    try {
      if (editNote && editNote._id) {
        // Update existing note
        const { data } = await updateNote(editNote._id, noteData);
        onUpdate(data); // update state in App
      } else {
        // Create new note
        const { data } = await createNote(noteData);
        onAdd(data); // add to state in App
      }

      // Clear form after submit
      setTitle("");
      setContent("");
      setTags("");
      setCategory("General");
    } catch (err) {
      console.error("Error saving note:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h2 className="form-title">{editNote ? "Edit Note" : "Add Note"}</h2>

      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="note-input"
        required
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="note-textarea"
        required
      />

      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="note-input"
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="note-input"
      />

      <button type="submit" className="note-button">
        {editNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}
