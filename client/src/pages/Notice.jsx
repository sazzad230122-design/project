import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import io from "socket.io-client";

// Initialize socket connection
const socket = io("http://localhost:5000");

function Notice() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Function to fetch notices from database
  const getNotices = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notices");
      const data = await res.json();
      if (data.success) {
        setNotices(data.data);
      }
    } catch (err) {
      toast.error("Failed to load notices");
    }
  };

  useEffect(() => {
    getNotices();
  }, []);

  // 2. Real-time socket listeners
  useEffect(() => {
    socket.on("new-notice", (newNotice) => {
      setNotices((prev) => [newNotice, ...prev]);
      toast.info(`New Notice: ${newNotice.title}`);
    });

    socket.on("delete-notice", (noticeId) => {
      setNotices((prev) => prev.filter((n) => n._id !== noticeId));
    });

    // Cleanup listeners on component unmount
    return () => {
      socket.off("new-notice");
      socket.off("delete-notice");
    };
  }, []);

  // 3. Add Notice function
  const addNotice = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Notice Added");
        setTitle("");
        setContent("");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Error adding notice");
    } finally {
      setLoading(false);
    }
  };

  // 4. Delete Notice function
  const deleteNotice = async (id) => {
    if (!window.confirm("Delete this notice?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/notices/${id}`, { 
        method: "DELETE" 
      });
      const data = await res.json();
      if (!data.success) {
        toast.error("Delete failed");
      }
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      <Sidebar />
      <div style={styles.main}>
        <h1>📢 Notice Board</h1>

        <form onSubmit={addNotice} style={styles.form}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            style={styles.input}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            style={styles.textarea}
          />
          <button disabled={loading} style={styles.button}>
            {loading ? "Adding..." : "Add Notice"}
          </button>
        </form>

        <div style={styles.list}>
          {notices.map((n) => (
            <div key={n._id} style={styles.card}>
              <h3>{n.title}</h3>
              <p>{n.content}</p>
              <button
                onClick={() => deleteNotice(n._id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh" },
  main: { flex: 1, padding: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "10px" },
  textarea: { padding: "10px", minHeight: "100px" },
  button: { padding: "10px", background: "green", color: "white", cursor: "pointer" },
  list: { marginTop: "20px", display: "grid", gap: "10px" },
  card: { padding: "10px", border: "1px solid #ccc", borderRadius: "5px" },
  deleteBtn: { background: "red", color: "white", padding: "5px", cursor: "pointer" },
};

export default Notice;