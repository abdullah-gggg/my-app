import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { auth, db } from "../../config/firebase";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // PROTECTED ROUTE: if nobody is logged in, send them to /login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // READ (only the logged-in user's tasks)
  const loadItems = async () => {
    try {
      const q = query(collection(db, "tasks"), where("uid", "==", user.uid));
      const snapshot = await getDocs(q);
      setItems(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (error) {
      console.log(error);
      alert("Could not load tasks");
    }
  };

  useEffect(() => {
    if (user) {
      loadItems();
    }
  }, [user]);

  const resetForm = () => {
    setTitle("");
    setDue("");
    setEditingId(null);
  };

  // CREATE and UPDATE
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateDoc(doc(db, "tasks", editingId), { title, due });
        alert("Task updated");
      } else {
        const docRef = await addDoc(collection(db, "tasks"), { title, due, uid: user.uid });
        alert(`Task saved. ID: ${docRef.id}`);
      }
      resetForm();
      loadItems();
    } catch (error) {
      console.log(error);
      alert("Could not save task");
    }
  };

  const startEdit = (item) => {
    setTitle(item.title);
    setDue(item.due);
    setEditingId(item.id);
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
      if (editingId === id) resetForm();
      loadItems();
    } catch (error) {
      console.log(error);
      alert("Could not delete task");
    }
  };

  // SEARCH (array filter method)
  const searchText = search.trim().toLowerCase();
  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchText) || item.due.toLowerCase().includes(searchText)
  );

  if (!user) return null;

  return (
    <main>
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 pt-6">
        <ol className="inline-flex items-center space-x-2 text-xs text-slate-500">
          <li>
            <Link to="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <span>/</span>
          </li>
          <li aria-current="page" className="text-indigo-600 font-semibold">
            Dashboard
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl mx-auto px-6 py-10 text-center">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">
          Task Manager
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-3 mb-2">
          My Study Tasks
        </h1>
        <p className="text-slate-600 text-sm md:text-base">
          Add, edit, search and delete your study tasks synced securely with your account.
        </p>
      </header>

      <section aria-labelledby="form-title" className="max-w-3xl mx-auto px-6">
        <article className="bg-white border border-slate-200 rounded-3xl p-8 shadow-lg">
          <h2 id="form-title" className="text-xl font-bold text-slate-900 mb-5">
            {editingId ? "Edit Task" : "Add a Task"}
          </h2>

          <form onSubmit={handleSave}>
            <fieldset className="space-y-5">
              <legend className="sr-only">Task details</legend>

              <div>
                <label htmlFor="task-title" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Title *
                </label>
                <input
                  id="task-title"
                  type="text"
                  placeholder="Task title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="task-due" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Due Date *
                </label>
                <input
                  id="task-due"
                  type="text"
                  placeholder="Due date (e.g. 25 December)"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition text-sm cursor-pointer"
                  type="submit"
                >
                  {editingId ? "Update" : "Add"}
                </button>
                {editingId && (
                  <button
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-xl transition text-sm cursor-pointer"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </fieldset>
          </form>
        </article>
      </section>

      <section aria-labelledby="list-title" className="max-w-3xl mx-auto px-6 py-10 pb-20">
        <div className="flex items-center justify-between mb-4">
          <h2 id="list-title" className="text-xl font-bold text-slate-900">
            Your Tasks
          </h2>
          <span
            className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full"
            aria-live="polite"
          >
            {filteredItems.length} of {items.length} tasks
          </span>
        </div>

        <label htmlFor="search" className="sr-only">
          Search tasks
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm mb-5 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
        />

        {filteredItems.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-6 text-center text-sm text-slate-500">
            No tasks found.
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredItems.map((item) => (
              <li
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                key={item.id}
              >
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">Due: {item.due}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg transition cursor-pointer"
                    onClick={() => startEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 rounded-lg transition cursor-pointer"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
