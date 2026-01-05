export default function BookForm({ newBook, setNewBook, addBook, editingBookIndex }) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        placeholder="Book title"
        value={newBook.title}
        onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
      />
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        placeholder="Author name"
        value={newBook.author}
        onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
      />
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        placeholder="Category"
        value={newBook.category}
        onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
      />
      <button
        onClick={addBook}
        className="px-4 py-2 bg-green-500 text-white rounded"
      >
        {editingBookIndex !== null ? "Update Book" : "Add Book"}
      </button>
    </div>
  );
}
