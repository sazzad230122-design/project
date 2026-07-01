import React, { useState } from "react";
import { toast } from "react-hot-toast";
const initialPrayerTimes = [
  { id: 1, name: "Tahajjut", azan: "03:00 AM", jamaat: "03:30 AM", isSpecial: true },
  { id: 2, name: "Sahari End", azan: "---", jamaat: "04:08 AM", isSpecial: true },
  { id: 3, name: "Fajr", azan: "04:15 AM", jamaat: "04:45 AM", isSpecial: false },
  { id: 4, name: "Dhuhr", azan: "12:15 PM", jamaat: "01:30 PM", isSpecial: false },
  { id: 5, name: "Asr", azan: "04:45 PM", jamaat: "05:15 PM", isSpecial: false },
  { id: 6, name: "Iftar Time", azan: "---", jamaat: "06:52 PM", isSpecial: true },
  { id: 7, name: "Maghrib", azan: "06:55 PM", jamaat: "07:00 PM", isSpecial: false },
  { id: 8, name: "Isha", azan: "08:15 PM", jamaat: "08:45 PM", isSpecial: false },
  { id: 9, name: "Jummah", azan: "12:30 PM", jamaat: "01:30 PM", isSpecial: false },
];
export default function PrayerTimes() {
  const [prayerTimes, setPrayerTimes] = useState(initialPrayerTimes);
  const [isSaving, setIsSaving] = useState(false);
  const handleTimeChange = (id, field, value) => {
    setPrayerTimes((prev) =>
      prev.map((time) => (time.id === id ? { ...time, [field]: value } : time))
    );
  };
  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Timings updated successfully! 🕋");
    } catch (error) {
      toast.error("Failed to update schedule.");
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div style={styles.container}>
      {/* TOP HEADER CARD */}
      <div style={styles.cardRow}>
        <div style={styles.headerFlex}>
          <div>
            <h1 style={styles.title}>🕒 Prayer Times Management</h1>
            <p style={styles.subtitle}>Configure daily prayer, Sahari, Iftar, and Tahajjut schedules.</p>
          </div>
          <button 
            onClick={handleSave} 
            disabled={isSaving} 
            style={{ ...styles.actionBtn, ...(isSaving ? styles.disabledBtn : {}) }}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
      {/* LABELS FOR THE COLUMNS */}
      <div style={styles.labelsRow}>
        <div style={{ textAlign: "left", paddingLeft: "52px" }}>Prayer Name</div>
        <div style={{ textAlign: "center" }}>Azan Time</div>
        <div style={{ textAlign: "center" }}>Jamaat Time</div>
      </div>
      {/* PRAYER TIMES BOXES LIST (Matched to Image Style) */}
      <div style={styles.listContainer}>
        {prayerTimes.map((prayer) => (
          <div key={prayer.id} style={styles.cardRow}>
            {/* Left: Indicator & Name */}
            <div style={styles.nameSection}>
              <div style={{ ...styles.avatarIcon, ...(prayer.isSpecial ? styles.specialAvatar : {}) }}>
                {prayer.isSpecial ? "✨" : "🕌"}
              </div>
              <span style={styles.prayerName}>{prayer.name}</span>
            </div>
            {/* Center: Azan Input Box */}
            <div style={styles.inputWrapper}>
              <input
                type="text"
                value={prayer.azan}
                disabled={prayer.azan === "---"}
                onChange={(e) => handleTimeChange(prayer.id, "azan", e.target.value)}
                style={{ ...styles.inputField, ...(prayer.azan === "---" ? styles.disabledInput : {}) }}
              />
            </div>
            {/* Right: Jamaat Input Box */}
            <div style={styles.inputWrapper}>
              <input
                type="text"
                value={prayer.jamaat}
                onChange={(e) => handleTimeChange(prayer.id, "jamaat", e.target.value)}
                style={styles.inputField}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
/* 🎨 Customized CSS to replicate the layout style in image_996c65.png */
const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#0d1321", 
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    color: "#ffffff",
  },
  cardRow: {
    backgroundColor: "#161f30", // Exact dark background fill from the image blocks
    borderRadius: "14px",      // Rounded corners as seen in the Admin/Dashboard boxes
    padding: "16px 24px",
    marginBottom: "12px",       // Creates the separated floating look instead of a rigid table
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr 1fr",
    alignItems: "center",
    border: "1px solid rgba(255, 255, 255, 0.01)",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  headerFlex: {
    gridColumn: "1 / -1",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#22c55e", // The bright active green from the logo
    margin: 0,
  },
  subtitle: {
    fontSize: "13px",
    color: "#94a3b8",
    marginTop: "4px",
    marginBottom: 0,
  },
  actionBtn: {
    padding: "12px 26px",
    backgroundColor: "#1b9c4b", // Solid premium green button matching "Add User" active state
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  disabledBtn: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
  labelsRow: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr 1fr",
    padding: "10px 24px",
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
  },
  nameSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  avatarIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    backgroundColor: "rgba(34, 197, 94, 0.15)", // Premium soft tint green behind icons
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "16px",
  },
  specialAvatar: {
    backgroundColor: "rgba(168, 85, 247, 0.15)", // Soft purple for special timings
  },
  prayerName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#e2e8f0",
  },
  inputWrapper: {
    display: "flex",
    justifyContent: "center",
  },
  inputField: {
    width: "130px",
    backgroundColor: "#0d1321", // Inner input field matching core system layout background
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "10px",
    padding: "10px",
    color: "#ffffff",
    textAlign: "center",
    fontFamily: "monospace",
    fontSize: "14px",
    fontWeight: "600",
    outline: "none",
    transition: "border-color 0.2s ease",
  },
  disabledInput: {
    opacity: 0.2,
    color: "#64748b",
    cursor: "not-allowed",
    border: "1px dashed rgba(255, 255, 255, 0.05)",
  },
};