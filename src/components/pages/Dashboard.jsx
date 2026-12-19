import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
    <main className="container">
      <h2>Dashboard</h2>

      <form className="form" onSubmit={handleSave}>
        <input type="text" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Due date (e.g. 25 December)" value={due} onChange={(e) => setDue(e.target.value)} required />
        <button className="btn" type="submit">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button className="btn btn-gray" type="button" onClick={resetForm}>Cancel</button>
        )}
      </form>

      <input className="search" type="text" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />

      {filteredItems.length === 0 && <p style={{ textAlign: "center" }}>No tasks found.</p>}

      {filteredItems.map((item) => (
        <div className="item" key={item.id}>
          <div>
            <strong>{item.title}</strong>
            <div>Due: {item.due}</div>
          </div>
          <div className="item-actions">
            <button className="btn btn-small" onClick={() => startEdit(item)}>Edit</button>
            <button className="btn btn-small btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        </div>
      ))}
    </main>
  );
}