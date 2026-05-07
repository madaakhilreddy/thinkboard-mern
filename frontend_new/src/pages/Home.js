import { useEffect, useState } from "react";
import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "../api/api";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleUpdate = async (id, updatedNote) => {
    await updateNote(id, updatedNote);
    fetchNotes();
  };

  const handleAdd = async (note) => {
    await createNote(note);
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    fetchNotes();
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🧠 ThinkBoard</h1>

      <input
        type="text"
        placeholder="Search notes..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <NoteForm onAdd={handleAdd} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <NotesList
        notes={filteredNotes}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Home;