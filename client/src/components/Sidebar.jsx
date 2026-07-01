import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [noticeCount, setNoticeCount] = useState(0);
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };
  const activeLink = (path) => ({
    ...styles.link,
    ...(location.pathname === path ? styles.activeLink : {}),
  });
  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/notices");
        const data = await res.json();
        if (data.success) {
          setNoticeCount(data.data.length);
        }
      } catch (err) {
        console.log("Notice fetch error:", err.message);
      }
    };
    fetchNotices();
  }, []);
  return (
    <div style={styles.sidebar}>
      {/* BRAND */}
      <div style={styles.brand}>
        <div style={styles.logoIcon}>🕋</div>
        <div style={styles.brandText}>
          Mosque Management
        </div>
        <div style={styles.sub}>
          Professional Admin Panel
        </div>
      </div>
      {/* USER */}
      <div style={styles.user}>
        <div style={styles.avatar}>👤</div>
        <div>
          <div style={styles.name}>
            {user?.name || "Admin"}
          </div>
          <div style={styles.email}>
            {user?.email || "admin@gmail.com"}
          </div>
        </div>
      </div>
      {/* MENU */}
      <div style={styles.menu}>
        <Link to="/dashboard" style={activeLink("/dashboard")}>
          📊 Dashboard
        </Link>
        {/* ONLY PRAYER TIMES ADDED HERE */}
        <Link to="/prayer-times" style={activeLink("/prayer-times")}>
          🕒 Prayer Times
        </Link>
        <Link to="/users" style={activeLink("/users")}>
          👥 Users
        </Link>
        <Link to="/add-user" style={activeLink("/add-user")}>
          ➕ Add User
        </Link>
        <Link to="/donation" style={activeLink("/donation")}>
          💰 Donation
        </Link>
        {/* NEW EXPENSE MENU */}
        <Link to="/expense" style={activeLink("/expense")}>
          💸 Expense
        </Link>
        <Link to="/notice" style={activeLink("/notice")}>
          📢 Notice Board

          {noticeCount > 0 && (
            <span style={styles.badge}>
              {noticeCount}
            </span>
          )}
        </Link>
      </div>
      {/* FOOTER */}
      <div style={styles.footer}>
        <button onClick={logout} style={styles.logout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
const styles = {
  sidebar: {
    width: "290px",
    height: "100vh",
    padding: "22px",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg,#020617,#0f172a,#111827)",
    color: "white",
    borderRight: "1px solid rgba(255,255,255,0.06)",
    overflowY: "auto",
  },
  brand: {
    textAlign: "center",
    marginBottom: "25px",
  },
  logoIcon: {
    fontSize: "40px",
  },
  brandText: {
    fontSize: "18px",
    fontWeight: "900",
    color: "#22c55e",
  },
  sub: {
    fontSize: "12px",
    color: "#94a3b8",
  },
  user: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    padding: "14px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.05)",
    marginBottom: "20px",
  },
  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#22c55e",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px",
  },
  name: {
    fontWeight: "700",
  },
  email: {
    fontSize: "12px",
    color: "#94a3b8",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  link: {
    textDecoration: "none",
    color: "#cbd5e1",
    padding: "12px 16px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.03)",
    fontWeight: "600",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  activeLink: {
    background: "linear-gradient(135deg,#22c55e,#15803d)",
    color: "white",
  },
  badge: {
    background: "#ef4444",
    color: "white",
    fontSize: "11px",
    padding: "3px 8px",
    borderRadius: "20px",
    fontWeight: "700",
  },
  footer: {
    marginTop: "auto",
    paddingTop: "20px",
  },
  logout: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "#ef4444",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
  },
};
export default Sidebar;