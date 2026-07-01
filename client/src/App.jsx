import { Suspense, lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

// 🚀 Lazy Loading Components for ultra-fast initial load & smooth transitions
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const PrayerTimes = lazy(() => import("./pages/PrayerTimes")); // 👈 নতুন নামাজের সময়সূচী পেজ যুক্ত করা হলো
const Users = lazy(() => import("./pages/Users"));
const AddUser = lazy(() => import("./pages/AddUser"));
const Donation = lazy(() => import("./pages/Donations")); 
const Notice = lazy(() => import("./pages/Notice"));
const Expense = lazy(() => import("./pages/Expense"));

/* 🔒 Protected Route */
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
}

/* 🔓 Public Route */
function PublicRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? <Navigate to="/dashboard" replace /> : children;
}

/* ⚡ Premium Glowing Page Loader */
function PageLoader() {
  return (
    <div style={styles.loaderContainer}>
      <div style={styles.spinner}></div>
      <p style={styles.loaderText}>Loading Mosque System...</p>
    </div>
  );
}

/* 🎨 Ultra-Modern 404 Dashboard Page */
function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={styles.notFoundContainer}>
      <div style={styles.notFoundCard}>
        <h1 style={styles.glitchTitle}>404</h1>
        <h2 style={styles.notFoundHeading}>Oops! Page Lost in Space</h2>
        <p style={styles.notFoundSubtext}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <button onClick={() => navigate("/dashboard")} style={styles.glowBtn}>
          ⚡ Back to Dashboard
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      {/* Toast notifications styling updated to glassmorphism */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#161f30',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
          }
        }}
      />
      <BrowserRouter>
        {/* Suspense handles the loading fallback elegantly */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* LOGIN */}
            <Route
              path="/"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            {/* DASHBOARD */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            {/* PRAYER TIMES - FIXED ✅ */}
            <Route
              path="/prayer-times"
              element={
                <PrivateRoute>
                  <PrayerTimes /> {/* 👈 এখানে এখন সরাসরি প্রফেশনাল নামাজের সময়সূচী ড্যাশবোর্ড দেখাবে */}
                </PrivateRoute>
              }
            />
            {/* USERS */}
            <Route
              path="/users"
              element={
                <PrivateRoute>
                  <Users />
                </PrivateRoute>
              }
            />
            {/* ADD USER */}
            <Route
              path="/add-user"
              element={
                <PrivateRoute>
                  <AddUser />
                </PrivateRoute>
              }
            />
            {/* DONATION BOARD */}
            <Route
              path="/donation"
              element={
                <PrivateRoute>
                  <Donation /> 
                </PrivateRoute>
              }
            />
            {/* NOTICE BOARD */}
            <Route
              path="/notice"
              element={
                <PrivateRoute>
                  <Notice />
                </PrivateRoute>
              }
            />
            {/* EXPENSE */}
            <Route
              path="/expense"
              element={
                <PrivateRoute>
                  <Expense />
                </PrivateRoute>
              }
            />
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

/* 💎 Premium Dark UI Core Styles */
const styles = {
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#0b121f",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "3px solid rgba(18, 140, 75, 0.1)",
    borderTop: "3px solid #128c4b",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    boxShadow: "0 0 15px rgba(18, 140, 75, 0.3)",
  },
  loaderText: {
    marginTop: "20px",
    color: "#94a3b8",
    fontSize: "14px",
    letterSpacing: "1px",
  },
  notFoundContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#0b121f",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    padding: "20px",
  },
  notFoundCard: {
    background: "#161f30",
    padding: "50px 40px",
    borderRadius: "24px",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.03)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    maxWidth: "450px",
    width: "100%",
  },
  glitchTitle: {
    fontSize: "96px",
    fontWeight: "900",
    margin: 0,
    background: "linear-gradient(45deg, #ef4444, #f97316)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-2px",
    lineHeight: 1,
  },
  notFoundHeading: {
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: "700",
    marginTop: "15px",
    marginBottom: "10px",
  },
  notFoundSubtext: {
    color: "#94a3b8",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 30px 0",
  },
  glowBtn: {
    padding: "12px 28px",
    border: "none",
    background: "linear-gradient(135deg, #128c4b 0%, #16a34a 100%)",
    color: "white",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(22, 163, 74, 0.3)",
    transition: "all 0.3s ease",
  },
};

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
  document.head.appendChild(styleSheet);
}

export default App;