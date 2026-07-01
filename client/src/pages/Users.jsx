import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
const ROLES = [
  "Member", "Imam", "Moyajjjem", "Khadem", "President", 
  "Cashier/Treasurer", "Committee Member", "Admin",
];
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "Member" });
  const API = "http://localhost:5000/api/users";
  useEffect(() => { fetchUsers(); }, []);
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API, { headers: { Authorization: `Bearer ${token}` } });
      setUsers(res.data?.data || []);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };
  const handleUpdate = async () => {
    if (!editingUser) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/${editingUser._id}`, formData, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      toast.success("User Updated Successfully");
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      toast.error("Update Failed");
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this user?")) return;
    try {
      setDeletingId(id);
      const token = localStorage.getItem("token");
      await axios.delete(`${API}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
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
        <div style={styles.header}>
          <h1 style={styles.title}>👥 User Management</h1>
          <p style={styles.subtitle}>Manage mosque members and their roles professionally</p>
        </div>
        {/* EDIT CARD */}
        {editingUser && (
          <div style={styles.editCard}>
            <h3 style={styles.editTitle}>✏️ Edit User Details</h3>
            <div style={styles.formGrid}>
              <input style={styles.input} value={formData.name} placeholder="Name" 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              <input style={styles.input} value={formData.email} placeholder="Email" 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              {/* Updated Dropdown */}
              <select 
                style={styles.selectInput} 
                value={formData.role} 
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role} style={{ background: "#0f172a" }}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div style={styles.buttonRow}>
              <button onClick={handleUpdate} style={styles.updateBtn}>Update Changes</button>
              <button onClick={() => setEditingUser(null)} style={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        )}
        {/* TABLE */}
        <div style={styles.tableCard}>
          {loading ? <h3 style={{ textAlign: "center", padding: "20px" }}>⏳ Loading data...</h3> : (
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
                  <tr key={u._id} style={styles.tr}>
                    <td style={styles.td}>{u.name}</td>
                    <td style={styles.td}>{u.email}</td>
                    <td style={styles.td}><span style={styles.roleBadge}>{u.role}</span></td>
                    <td style={styles.td}>
                      <button style={styles.editBtn} onClick={() => { setEditingUser(u); setFormData({ name: u.name, email: u.email, role: u.role }); }}>✏️</button>
                      <button style={styles.deleteBtn} onClick={() => handleDelete(u._id)}>{deletingId === u._id ? "..." : "🗑"}</button>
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
const styles = {
  page: { display: "flex", minHeight: "100vh", background: "#050a14", color: "#e2e8f0" },
  main: { flex: 1, padding: "30px" },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { fontSize: "32px", fontWeight: "800", color: "#10b981", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  editCard: { background: "#0f172a", padding: "25px", borderRadius: "16px", border: "1px solid #1e293b", marginBottom: "25px" },
  editTitle: { color: "#10b981", marginBottom: "20px", marginTop: 0 },
  input: { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #334155", background: "#020617", color: "white", outline: "none" },
  selectInput: { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #334155", background: "#020617", color: "white", outline: "none", cursor: "pointer", appearance: "auto" },
  tableCard: { background: "#0f172a", borderRadius: "16px", border: "1px solid #1e293b", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "16px", color: "#94a3b8", borderBottom: "1px solid #1e293b", textAlign: "center" },
  td: { padding: "16px", borderBottom: "1px solid #1e293b", textAlign: "center" },
  tr: { transition: "0.3s" },
  roleBadge: { padding: "4px 12px", borderRadius: "12px", background: "#064e3b", color: "#34d399", fontSize: "12px", fontWeight: "600" },
  editBtn: { background: "#0369a1", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", marginRight: "5px" },
  deleteBtn: { background: "#991b1b", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },
  updateBtn: { background: "#10b981", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  cancelBtn: { background: "#475569", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", marginLeft: "10px" },
  buttonRow: { display: "flex" }
};

export default Users;