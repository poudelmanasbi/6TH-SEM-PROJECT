import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaBook, FaUser, FaSignOutAlt, FaMoon, FaSun, FaBars } from "react-icons/fa";

// Toast Component
const Toast = ({ message, type }) => {
  const colors = { success: "bg-green-500", error: "bg-red-500", info: "bg-blue-500" };
  return <div className={`text-white px-4 py-2 rounded shadow-md ${colors[type]} animate-slideIn`}>{message}</div>;
};

// Reusable Input Component
const Input = ({ placeholder, value, onChange, darkMode }) => (
  <input
    type="text"
    placeholder={placeholder}
    className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400" : "border-gray-300 bg-white text-black placeholder-gray-500"} p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all hover:border-blue-400`}
    value={value}
    onChange={onChange}
  />
);

export default function Dashboard() {
  const navigate = useNavigate();

  // States
  const [authors, setAuthors] = useState(JSON.parse(localStorage.getItem("authors")) || []);
  const [books, setBooks] = useState(JSON.parse(localStorage.getItem("books")) || []);
  const [newAuthor, setNewAuthor] = useState("");
  const [newBook, setNewBook] = useState({ title: "", author: "", category: "" });
  const [authorSearch, setAuthorSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [editingAuthorIndex, setEditingAuthorIndex] = useState(null);
  const [editingBookIndex, setEditingBookIndex] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [highlightedAuthors, setHighlightedAuthors] = useState([]);
  const [highlightedBooks, setHighlightedBooks] = useState([]);
  const [deleteModal, setDeleteModal] = useState({ show: false, type: "", index: null });
  const [activeMenu, setActiveMenu] = useState("authors");

  // Toast
  const addToast = (msg, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message: msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  // Auth check
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) navigate("/login");
  }, [navigate]);

  // Author Functions
  const saveAuthor = () => {
    if (!newAuthor.trim()) return addToast("Enter author name!", "error");
    if (authors.includes(newAuthor.trim()) && editingAuthorIndex === null) return addToast("Author exists!", "error");

    const updated = [...authors];
    let index;
    if (editingAuthorIndex !== null) {
      updated[editingAuthorIndex] = newAuthor.trim();
      index = editingAuthorIndex;
      addToast("Author updated!", "info");
      setEditingAuthorIndex(null);
    } else {
      updated.push(newAuthor.trim());
      index = updated.length - 1;
      addToast("Author added!", "success");
    }
    setAuthors(updated);
    localStorage.setItem("authors", JSON.stringify(updated));
    setNewAuthor("");
    setHighlightedAuthors((prev) => [...prev, index]);
    setTimeout(() => setHighlightedAuthors((prev) => prev.filter((i) => i !== index)), 1000);
  };
  const editAuthor = (i) => { setNewAuthor(authors[i]); setEditingAuthorIndex(i); };
  const deleteAuthor = (i) => { 
    const updated = authors.filter((_, idx) => idx !== i); 
    setAuthors(updated); 
    localStorage.setItem("authors", JSON.stringify(updated)); 
    addToast("Author deleted!", "error"); 
  };

  // Book Functions
  const saveBook = () => {
    const { title, author, category } = newBook;
    if (!title || !author || !category) return addToast("Fill all fields!", "error");
    if (books.some((b, i) => b.title === title && b.author === author && i !== editingBookIndex))
      return addToast("Book exists!", "error");

    const updated = [...books];
    let index;
    if (editingBookIndex !== null) {
      updated[editingBookIndex] = newBook;
      index = editingBookIndex;
      addToast("Book updated!", "info");
      setEditingBookIndex(null);
    } else {
      updated.push(newBook);
      index = updated.length - 1;
      addToast("Book added!", "success");
    }
    setBooks(updated);
    localStorage.setItem("books", JSON.stringify(updated));
    setNewBook({ title: "", author: "", category: "" });
    setHighlightedBooks((prev) => [...prev, index]);
    setTimeout(() => setHighlightedBooks((prev) => prev.filter((i) => i !== index)), 1000);
  };
  const editBook = (i) => setNewBook(books[i]) || setEditingBookIndex(i);
  const deleteBook = (i) => { const updated = books.filter((_, idx) => idx !== i); setBooks(updated); localStorage.setItem("books", JSON.stringify(updated)); addToast("Book deleted!", "error"); };

  // Logout
  const logout = () => { localStorage.removeItem("currentUser"); navigate("/login"); addToast("Logged out!", "info"); };

  // Filters
  const filteredAuthors = authors.filter(a => a.toLowerCase().includes(authorSearch.toLowerCase()));
  const filteredBooks = books.filter(b =>
    (b.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
     b.author.toLowerCase().includes(bookSearch.toLowerCase()) ||
     b.category.toLowerCase().includes(bookSearch.toLowerCase())) &&
     (categoryFilter ? b.category === categoryFilter : true)
  );

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gradient-to-r from-purple-100 via-blue-100 to-pink-100"} flex min-h-screen transition-colors duration-500`}>

      {/* Sidebar */}
      <div className={`fixed md:relative top-0 left-0 h-full z-40 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ${darkMode ? "bg-gray-800" : "bg-gradient-to-b from-purple-600 to-blue-600"} text-white shadow-xl rounded-tr-3xl rounded-br-3xl p-6 flex flex-col gap-6`}>
        <h1 className="text-2xl font-bold mb-6 text-center">Library</h1>
        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:scale-105 ${activeMenu==="authors"?"bg-purple-700":""}`} onClick={()=>setActiveMenu("authors")}><FaUser /> Authors</button>
        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:scale-105 ${activeMenu==="books"?"bg-purple-700":""}`} onClick={()=>setActiveMenu("books")}><FaBook /> Books</button>
        <button onClick={logout} className="flex items-center gap-2 mt-auto px-4 py-2 rounded-lg hover:scale-105 bg-red-500 hover:bg-red-600"><FaSignOutAlt /> Logout</button>
      </div>

      {/* Main */}
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-purple-700">📚 Dashboard</h2>
          <div className="flex items-center gap-4">
            <span className="font-semibold">{JSON.parse(localStorage.getItem("currentUser"))?.username || "User"}</span>
            <button onClick={() => setSidebarOpen(!sidebarOpen)}><FaBars size={24} /></button>
            <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <FaSun size={24}/> : <FaMoon size={24}/>}</button>
          </div>
        </div>

        {/* Toasts */}
        <div className="fixed top-5 right-5 flex flex-col gap-2 z-50">{toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} />)}</div>

        {/* Delete Modal */}
        {deleteModal.show && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded shadow-lg">
              <h2 className="text-xl font-bold mb-4">Are you sure?</h2>
              <div className="flex justify-end gap-2">
                <button onClick={()=>setDeleteModal({show:false,type:"",index:null})} className="px-4 py-2 rounded bg-gray-300">Cancel</button>
                <button onClick={()=>{
                  if(deleteModal.type==="author") deleteAuthor(deleteModal.index);
                  else deleteBook(deleteModal.index);
                  setDeleteModal({show:false,type:"",index:null});
                }} className="px-4 py-2 rounded bg-red-500 text-white">Delete</button>
              </div>
            </div>
          </div>
        )}

        {/* Authors Section */}
        {activeMenu==="authors" && <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow-2xl p-6 mb-6`}>
          <h3 className="text-2xl font-bold mb-4 text-purple-600">Authors</h3>
          <div className="flex flex-col sm:flex-row gap-2 mb-4 flex-wrap">
            <Input placeholder="Author name" value={newAuthor} onChange={e => setNewAuthor(e.target.value)} darkMode={darkMode} />
            <button onClick={saveAuthor} className={`px-5 py-2 rounded-lg text-white font-bold ${editingAuthorIndex !== null ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}>{editingAuthorIndex !== null ? "Update" : "Add"}</button>
          </div>
          <Input placeholder="Search authors..." value={authorSearch} onChange={e => setAuthorSearch(e.target.value)} darkMode={darkMode} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {filteredAuthors.map((author, i) => (
              <div key={i} className={`p-4 rounded-xl shadow-md transition-transform transform hover:scale-105 hover:shadow-xl hover:ring-2 ${highlightedAuthors.includes(i) ? "bg-green-500 text-white" : darkMode ? "bg-gray-700" : "bg-white"} animate-slideIn`}>
                <span className={`font-semibold ${highlightedAuthors.includes(i) ? "text-white" : "text-purple-700"}`}>{author}</span>
                <div className="flex gap-2 justify-end mt-2">
                  <button onClick={() => editAuthor(i)} className="text-white bg-blue-500 p-2 rounded-lg"><FaEdit /></button>
                  <button onClick={() => setDeleteModal({show:true,type:"author",index:i})} className="text-white bg-red-500 p-2 rounded-lg"><FaTrash /></button>
                </div>
              </div>
            ))}
          </div>
        </div>}

        {/* Books Section */}
        {activeMenu==="books" && <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow-2xl p-6`}>
          <h3 className="text-2xl font-bold mb-4 text-purple-600">Books</h3>
          <div className="flex flex-col sm:flex-row gap-2 mb-4 flex-wrap">
            {["title","author","category"].map(field => (
              <Input key={field} placeholder={field.charAt(0).toUpperCase()+field.slice(1)} value={newBook[field]} onChange={e => setNewBook({...newBook,[field]:e.target.value})} darkMode={darkMode} />
            ))}
            <button onClick={saveBook} className={`px-5 py-2 rounded-lg text-white font-bold ${editingBookIndex !== null ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}>{editingBookIndex !== null ? "Update" : "Add"}</button>
          </div>
          <Input placeholder="Search books..." value={bookSearch} onChange={e => setBookSearch(e.target.value)} darkMode={darkMode} />
          <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} className="border rounded p-2 mb-2">
            <option value="">All Categories</option>
            {[...new Set(books.map(b=>b.category))].map((c,i)=><option key={i} value={c}>{c}</option>)}
          </select>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {filteredBooks.map((book,i) => (
              <div key={i} className={`p-4 rounded-xl shadow-md transition-transform transform hover:scale-105 hover:shadow-xl hover:ring-2 ${highlightedBooks.includes(i) ? "bg-green-500 text-white" : darkMode ? "bg-gray-700" : "bg-gradient-to-r from-purple-50 via-blue-50 to-pink-50"} animate-slideIn`}>
                <div className="mb-2">
                  <div className="font-bold text-purple-700">{book.title}</div>
                  <div className="text-gray-600">{book.author}</div>
                  <div className="text-gray-500 text-sm">{book.category}</div>
                </div>
                <div className="flex gap-2 justify-end">
                  <button onClick={()=>editBook(i)} className="text-white bg-blue-500 p-2 rounded-lg"><FaEdit /></button>
                  <button onClick={()=>setDeleteModal({show:true,type:"book",index:i})} className="text-white bg-red-500 p-2 rounded-lg"><FaTrash /></button>
                </div>
              </div>
            ))}
          </div>
        </div>}

      </div>

      <style>{`
        @keyframes fadeSlideIn {0% { opacity: 0; transform: translateY(20px); }100% { opacity: 1; transform: translateY(0); }}
        .animate-slideIn { animation: fadeSlideIn 0.5s ease forwards; }
      `}</style>
    </div>
  );
}
