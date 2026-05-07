import NoteCard from "./NoteCard";

const NotesList = ({ notes, onDelete, onUpdate }) => {
  return (
    <div>
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default NotesList;
