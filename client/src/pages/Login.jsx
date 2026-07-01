import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and Password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/dashboard");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        {/* Futuristic Glowing Logo Wrapper */}
        <div style={styles.logoWrapper}>
          <div style={styles.logo}>🕌</div>
        </div>

        <h1 style={styles.title}>Mosque Management System</h1>
        <p style={styles.subtitle}>Institutional Control Panel Login</p>

        {error && (
          <div style={styles.errorBox}>
            <span style={{ marginRight: "6px" }}>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Security Password</label>
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ ...styles.input, paddingRight: "60px" }}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showBtn}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.btn,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? (
              <span style={styles.loadingFlex}>
                <span style={styles.spinner}></span> Authenticating...
              </span>
            ) : (
              "Secure Authorization"
            )}
          </button>
        </form>

        <div style={styles.footerNote}>
          Secured infrastructure with real-time socket monitoring.
        </div>
      </div>
    </div>
  );
}

/* 💎 Cyber-Glassmorphism Authentication Style Guide */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at center, #0f172a 0%, #020617 100%)",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    position: "relative",
    overflow: "hidden",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background: "radial-gradient(circle at 50% 30%, rgba(16, 185, 129, 0.08), transparent 50%)",
    pointerEvents: "none",
  },

  card: {
    width: "440px",
    padding: "45px 40px",
    borderRadius: "28px",
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.05)",
    textAlign: "center",
    color: "#f8fafc",
    zIndex: 1,
  },

  logoWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },

  logo: {
    fontSize: "54px",
    filter: "drop-shadow(0 0 12px rgba(16, 185, 129, 0.3))",
    background: "rgba(16, 185, 129, 0.1)",
    padding: "15px",
    borderRadius: "20px",
    border: "1px solid rgba(16, 185, 129, 0.2)",
    width: "60px",
    height: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  title: {
    margin: 0,
    color: "#f8fafc",
    fontSize: "24px",
    fontWeight: "800",
    letterSpacing: "-0.5px"
  },

  subtitle: {
    color: "#64748b",
    marginTop: "6px",
    marginBottom: "30px",
    fontSize: "14px",
    fontWeight: "500"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    textAlign: "left"
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },

  label: {
    fontSize: "12px",
    color: "#94a3b8",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    background: "rgba(15, 23, 42, 0.6)",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    ":focus": {
      borderColor: "#10b981",
      boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.15)"
    }
  },

  passwordWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center"
  },

  showBtn: {
    position: "absolute",
    right: "16px",
    border: "none",
    background: "transparent",
    color: "#10b981",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "11px",
    letterSpacing: "0.5px",
    padding: "4px"
  },

  btn: {
    width: "100%",
    padding: "15px",
    marginTop: "10px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    color: "#ffffff",
    fontWeight: "700",
    fontSize: "15px",
    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)",
    transition: "transform 0.1s ease, box-shadow 0.1s ease",
  },

  loadingFlex: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px"
  },

  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid #ffffff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite"
  },

  errorBox: {
    background: "rgba(244, 63, 94, 0.1)",
    border: "1px solid rgba(244, 63, 94, 0.2)",
    color: "#fb7185",
    padding: "12px 16px",
    borderRadius: "12px",
    marginBottom: "10px",
    fontSize: "13px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center"
  },

  footerNote: {
    marginTop: "30px",
    fontSize: "11px",
    color: "#475569",
    letterSpacing: "0.2px"
  }
};

export default Login;