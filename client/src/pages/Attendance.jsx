import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "member",
  });
  const API = "http://localhost:5000/api/users";
  useEffect(() => {
    fetchUsers();
  }, []);
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = res.data?.data || [];
      setUsers(data);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/${editingUser._id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("User Updated");
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      toast.error("Update Failed");
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      setDeletingId(id);
      const token = localStorage.getItem("token");
      await axios.delete(`${API}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("User Deleted");
      setUsers(users.filter((u) => u._id !== id));
    } catch (error) {
      toast.error("Delete Failed");
    } finally {
      setDeletingId(null);
    }
  };
  return (
    <div style={styles.page}>
      <Sidebar />

      <div style={styles.main}>

        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.title}>👥 Users Management</h1>
          <p style={styles.subtitle}>
            Manage all mosque members professionally
          </p>
        </div>

        {/* EDIT CARD */}
        {editingUser && (
          <div style={styles.editCard}>
            <h3 style={styles.editTitle}>✏️ Edit User</h3>

            <input
              style={styles.input}
              value={formData.name}
              placeholder="Name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              style={styles.input}
              value={formData.email}
              placeholder="Email"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <select
              style={styles.input}
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="member">Member</option>
              <option value="imam">Imam</option>
              <option value="admin">Admin</option>
            </select>

            <div style={styles.buttonRow}>
              <button onClick={handleUpdate} style={styles.updateBtn}>
                Update
              </button>

              <button
                onClick={() => setEditingUser(null)}
                style={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* TABLE */}
        <div style={styles.tableCard}>
          {loading ? (
            <h3 style={{ textAlign: "center" }}>⏳ Loading Users...</h3>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Role</th>
                  <th style={styles.th}>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td style={styles.td}>{u.name}</td>
                    <td style={styles.td}>{u.email}</td>
                    <td style={styles.td}>
                      <span style={styles.roleBadge}>{u.role}</span>
                    </td>

                    <td style={styles.td}>
                      <button
                        style={styles.editBtn}
                        onClick={() => {
                          setEditingUser(u);
                          setFormData({
                            name: u.name,
                            email: u.email,
                            role: u.role,
                          });
                        }}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(u._id)}
                      >
                        {deletingId === u._id ? "..." : "🗑 Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}
/* ================= STYLES ================= */
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
  },
  main: {
    flex: 1,
    padding: "25px",
  },
  /* 🔥 CENTER DASHBOARD FIX */
  header: {
    textAlign: "center",
    marginBottom: "25px",
  },
  title: {
    fontSize: "34px",
    fontWeight: "800",
    color: "#22c55e",
    margin: 0,
  },
  subtitle: {
    color: "#94a3b8",
    marginTop: "8px",
  },
  tableCard: {
    background: "#111827",
    borderRadius: "18px",
    padding: "20px",
    border: "1px solid #1f2937",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    padding: "15px",
    color: "#22c55e",
    borderBottom: "1px solid #1f2937",
  },
  td: {
    padding: "15px",
    textAlign: "center",
    borderBottom: "1px solid #1f2937",
  },
  roleBadge: {
    padding: "6px 12px",
    borderRadius: "20px",
    background: "#1e293b",
    color: "#22c55e",
    fontSize: "12px",
    fontWeight: "bold",
  },
  editBtn: {
    background: "#0284c7",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    marginRight: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  editCard: {
    background: "#111827",
    padding: "20px",
    borderRadius: "16px",
    marginBottom: "20px",
    border: "1px solid #1f2937",
  },
  editTitle: {
    marginBottom: "15px",
    color: "#22c55e",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
  },
  updateBtn: {
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cancelBtn: {
    background: "#475569",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Users;