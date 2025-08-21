// frontend/src/components/NoteList.js
import React from "react";

export default function NoteList({ notes, onDelete, onEdit, onTogglePinned, onToggleArchive }) {
  if (!notes || notes.length === 0) return <p className="no-notes">No notes found.</p>;

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div
          className={`note-card ${note.pinned ? "pinned" : ""} ${note.archived ? "archived" : ""}`}
          key={note._id}
        >
          {/* Title */}
          <h3 className="note-title">{note.title}</h3>

          {/* Content */}
          <p className="note-content">{note.content}</p>

          {/* Tags */}
          {note.tags && note.tags.length > 0 && (
            <div className="tags">
              {note.tags.map((tag, idx) => (
                <span key={idx} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Category */}
          {note.category && <div className="category">{note.category}</div>}

          {/* Status */}
          <div className="status">
            {note.pinned && <span className="pinned-status">📌 Pinned</span>}
            {note.archived && <span className="archived-status">📦 Archived</span>}
          </div>

          {/* Action Buttons */}
          <div className="actions">
            <button className="edit" onClick={() => onEdit(note)}>
              Edit
            </button>
            <button className="delete" onClick={() => onDelete(note._id)}>
              Delete
            </button>
            <button className="pin" onClick={() => onTogglePinned(note)}>
              {note.pinned ? "Unpin" : "Pin"}
            </button>
            <button className="archive" onClick={() => onToggleArchive(note)}>
              {note.archived ? "Unarchive" : "Archive"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
