export default function AuthorForm({ newAuthor, setNewAuthor, addAuthor, editingAuthorIndex }) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        placeholder="Enter author name"
        value={newAuthor}
        onChange={(e) => setNewAuthor(e.target.value)}
      />
      <button
        onClick={addAuthor}
        className="px-4 py-2 bg-green-500 text-white rounded"
      >
        {editingAuthorIndex !== null ? "Update Author" : "Add Author"}
      </button>
    </div>
  );
}
