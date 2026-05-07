import { useState } from "react";

const NoteCard = ({ note, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = async () => {
    await onUpdate(note._id, { title, content }); // 🔥 wait API
    setIsEditing(false);
  };

  return (
    <div className="note-card">
      {isEditing ? (
        <>
          <input
            className="edit-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="edit-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button className="btn btn-save" onClick={handleUpdate}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
        </>
      )}

      <div className="note-actions">
        <button
          className="btn btn-delete"
          onClick={() => onDelete(note._id)}
        >
          ❌ Delete
        </button>

        <button
          className="btn btn-edit"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "✏️ Edit"}
        </button>
      </div>
    </div>
  );
};

export default NoteCard;