import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("All fields are required ⚠️");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/users",
        { name, email, password, role },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("User Created Successfully ✅");
      setName("");
      setEmail("");
      setPassword("");
      setRole("member");
      setTimeout(() => {
        navigate("/users");
      }, 800);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create user ❌"
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div style={styles.page}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.title}>➕ Add New User</h1>
          <p style={styles.subtitle}>
            Create mosque members and administrators
          </p>
        </div>
        <div style={styles.card}>
          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Select Role
              </label>

              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value)
                }
                style={styles.input}
              >
                <option value="member">Member</option>
                <option value="imam">Imam</option>
                <option value="moyajjem">Moyajjem</option>
                <option value="khadem">Khadem</option>
                <option value="president">President</option>
                <option value="cashier">Cashier/Treasurer</option>
                <option value="committee_member">Committee Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading
                ? "Creating User..."
                : "➕ Create User"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b1220",
    color: "white",
  },
  main: {
    flex: 1,
    padding: "30px",
  },
  header: {
    textAlign: "center",
    marginBottom: "25px",
  },
  title: {
    margin: 0,
    fontSize: "34px",
    fontWeight: "800",
    color: "#22c55e",
    letterSpacing: "1px",
  },
  subtitle: {
    marginTop: "8px",
    color: "#94a3b8",
    fontSize: "14px",
  },
  card: {
    maxWidth: "650px",
    margin: "0 auto",
    padding: "30px",
    borderRadius: "22px",
    background:
      "rgba(17,24,39,0.95)",
    border: "1px solid #1f2937",
    boxShadow:
      "0 20px 60px rgba(0,0,0,0.45)",
    backdropFilter: "blur(20px)",
  },
  inputGroup: {
    marginBottom: "18px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: "#cbd5e1",
    fontWeight: "600",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "15px",
    marginTop: "10px",
    border: "none",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "white",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow:
      "0 10px 25px rgba(34,197,94,0.35)",
  },
};
export default AddUser;