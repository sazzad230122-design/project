import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Donation() {
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [donationType, setDonationType] = useState("General");
  const [paymentMethod, setPaymentMethod] = useState("Cash"); // New state
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- FETCH DONATIONS ---
  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/donations", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      
      if (Array.isArray(data)) {
        setDonations(data);
      } else if (data && Array.isArray(data.data)) {
        setDonations(data.data);
      } else {
        setDonations([]);
      }
    } catch (err) {
      toast.error("Failed to load donations");
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  // --- SUBMIT / ADD DONATION ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!donorName || !amount) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          donorName,
          amount: Number(amount),
          donationType,
          paymentMethod, // Sending payment method to backend
        }),
      });

      const data = await res.json();

      if (data.success || res.ok) {
        toast.success("Donation Added Successfully 🎉");
        setDonorName("");
        setAmount("");
        setDonationType("General");
        setPaymentMethod("Cash");
        fetchDonations();
      } else {
        toast.error(data.message || "Failed to save donation");
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  // --- DELETE DONATION ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this donation?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/donations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success || res.ok) {
        toast.success("Deleted Successfully");
        fetchDonations();
      } else {
        toast.error(data.message || "Delete failed");
      }
    } catch (err) {
      toast.error("Server error");
    }
  };

  // Helper function to format timestamp beautifully
  const formatTime = (isoString) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>💰 Donation Dashboard</h2>

        {/* INPUT FORM CARD */}
        <div style={styles.card}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <input
                type="text"
                placeholder="Donor Name"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                style={styles.input}
              />
              <input
                type="number"
                placeholder="Amount (৳)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={styles.input}
              />
              <select
                value={donationType}
                onChange={(e) => setDonationType(e.target.value)}
                style={styles.select}
              >
                <option value="General">General</option>
                <option value="Zakat">Zakat</option>
                <option value="Sadaka">Sadaka</option>
              </select>
              
              {/* NEW PAYMENT METHOD DROP-DOWN */}
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                style={styles.select}
              >
                <option value="Cash">💵 Cash</option>
                <option value="Bkash">📱 Bkash</option>
                <option value="Nagad">📱 Nagad</option>
                <option value="Rocket">📱 Rocket</option>
                <option value="PayPal">💳 PayPal</option>
                <option value="Visa Card">💳 Visa Card</option>
                <option value="Bank Card">🏦 Bank Card</option>
              </select>
            </div>
            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Saving..." : "Add Donation"}
            </button>
          </form>
        </div>

        {/* DATA TABLE CARD */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Recent Donations</h3>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Method</th>
                  <th style={styles.th}>Date & Time</th>
                  <th style={{ ...styles.th, textAlign: "center" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {donations.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={styles.noData}>
                      No records found.
                    </td>
                  </tr>
                ) : (
                  donations.map((d) => (
                    <tr key={d._id} style={styles.tableRow}>
                      <td style={styles.td}>{d.donorName}</td>
                      <td style={{ ...styles.td, fontWeight: "700", color: "#10b981" }}>
                        {d.amount} ৳
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badgeType}>{d.donationType}</span>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badgeMethod}>{d.paymentMethod || "Cash"}</span>
                      </td>
                      <td style={{ ...styles.td, color: "#94a3b8", fontSize: "14px" }}>
                        {formatTime(d.createdAt || d.date)}
                      </td>
                      <td style={{ ...styles.td, textAlign: "center" }}>
                        <button
                          onClick={() => handleDelete(d._id)}
                          style={styles.deleteBtn}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Donation;

/* ================= ULTRA MODERN DARK STYLES ================= */
const styles = {
  page: {
    padding: "40px 20px",
    background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
    minHeight: "100vh",
    color: "#f8fafc",
    fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },

  title: {
    fontSize: "34px",
    fontWeight: "800",
    marginBottom: "28px",
    letterSpacing: "-0.75px",
    background: "linear-gradient(to right, #38bdf8, #10b981)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  card: {
    background: "rgba(30, 41, 59, 0.7)",
    backdropFilter: "blur(8px)",
    padding: "26px",
    borderRadius: "16px",
    marginBottom: "26px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
  },

  cardTitle: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#f1f5f9",
    borderBottom: "1px solid #334155",
    paddingBottom: "10px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  formGroup: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    width: "100%",
  },

  input: {
    flex: "1",
    minWidth: "200px",
    padding: "14px 18px",
    borderRadius: "10px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "white",
    outline: "none",
    fontSize: "15px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  select: {
    flex: "1",
    minWidth: "160px",
    padding: "14px 18px",
    borderRadius: "10px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "white",
    outline: "none",
    fontSize: "15px",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  button: {
    padding: "14px 32px",
    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
    alignSelf: "flex-end",
    boxShadow: "0 4px 14px rgba(16, 185, 129, 0.3)",
    transition: "all 0.2s ease",
  },

  deleteBtn: {
    padding: "8px 16px",
    background: "rgba(239, 68, 68, 0.15)",
    border: "1px solid rgba(239, 68, 68, 0.4)",
    borderRadius: "8px",
    color: "#fca5a5",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
    transition: "all 0.2s ease",
  },

  tableWrapper: {
    overflowX: "auto",
    borderRadius: "12px",
    border: "1px solid #334155",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    fontSize: "15px",
  },

  th: {
    padding: "16px",
    borderBottom: "2px solid #334155",
    color: "#94a3b8",
    fontWeight: "700",
    background: "#1e293b",
    textTransform: "uppercase",
    fontSize: "13px",
    letterSpacing: "0.5px",
  },

  td: {
    padding: "16px",
    borderBottom: "1px solid #334155",
    color: "#e2e8f0",
    verticalAlign: "middle",
  },

  badgeType: {
    background: "rgba(56, 189, 248, 0.15)",
    padding: "6px 10px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#38bdf8",
    border: "1px solid rgba(56, 189, 248, 0.3)",
  },

  badgeMethod: {
    background: "rgba(241, 245, 249, 0.08)",
    padding: "6px 10px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "500",
    color: "#cbd5e1",
    border: "1px solid rgba(241, 245, 249, 0.15)",
  },

  noData: {
    textAlign: "center",
    padding: "40px",
    color: "#94a3b8",
    fontSize: "16px",
  },
};