import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

// Helper to format time strings cleanly into 12-hour AM/PM format
const formatTime12hr = (timeStr) => {
  if (!timeStr) return "—";
  const match = timeStr.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return timeStr;

  let [_, hoursStr, minutes] = match;
  let hours = parseInt(hoursStr, 10);
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const padHours = hours < 10 ? `0${hours}` : hours;
  
  return `${padHours}:${minutes} ${ampm}`;
};

// Helper to add minutes to a time string (HH:mm)
const addMinutesToTime = (timeStr, minsToAdd) => {
  if (!timeStr) return "—";
  const match = timeStr.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return timeStr;

  let hours = parseInt(match[1], 10);
  let minutes = parseInt(match[2], 10);

  minutes += minsToAdd;
  if (minutes >= 60) {
    hours += Math.floor(minutes / 60);
    minutes = minutes % 60;
  }
  hours = hours % 24;

  const hStr = String(hours).padStart(2, "0");
  const mStr = String(minutes).padStart(2, "0");
  return `${hStr}:${mStr}`;
};

// Helper to format JavaScript Date object into HH:mm format
const formatToTimeString = (dateObj) => {
  const h = String(dateObj.getHours()).padStart(2, '0');
  const m = String(dateObj.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
};

// Helper to convert HH:mm into absolute minutes of the day for easy comparison
const timeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const parts = timeStr.split(":");
  return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
};

function PrayerTimes() {
  const [apiTimes, setApiTimes] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Custom states for Admin Azan inputs
  const [customAzan, setCustomAzan] = useState({
    fajr: "", zohor: "", asr: "", maghrib: "", isha: ""
  });

  // Real-time error states for validation
  const [errors, setErrors] = useState({
    fajr: "", zohor: "", asr: "", maghrib: "", isha: ""
  });

  const fetchPabnaPrayerTimes = async () => {
    try {
      const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();

      const res = await fetch(
        `https://api.aladhan.com/v1/calendarByCity?city=Pabna&country=Bangladesh&method=1&month=${month}&year=${year}`
      );
      const data = await res.json();
      const dayData = data.data[today.getDate() - 1];

      if (dayData && dayData.timings) {
        const timings = dayData.timings;

        // --- Dynamic Tahajjud Calculation ---
        const maghribMatch = timings.Maghrib.match(/^(\d{1,2}):(\d{2})/);
        const fajrMatch = timings.Fajr.match(/^(\d{1,2}):(\d{2})/);
        let tahajjudString = "Last 1/3 of Night";

        if (maghribMatch && fajrMatch) {
          const maghribDate = new Date();
          maghribDate.setHours(Number(maghribMatch[1]), Number(maghribMatch[2]), 0, 0);

          const nextFajrDate = new Date();
          nextFajrDate.setDate(nextFajrDate.getDate() + 1);
          nextFajrDate.setHours(Number(fajrMatch[1]), Number(fajrMatch[2]), 0, 0);

          const totalNightMs = nextFajrDate - maghribDate;
          const oneThirdNightMs = totalNightMs / 3;
          const tahajjudStartDate = new Date(maghribDate.getTime() + (oneThirdNightMs * 2));
          tahajjudString = formatToTimeString(tahajjudStartDate);
        }

        // --- Dynamic Prohibited Times Calculation ---
        let zawalString = "15 min before Zohor";
        if (timings.Dhuhr) {
          const zohorMatch = timings.Dhuhr.match(/^(\d{1,2}):(\d{2})/);
          if (zohorMatch) {
            const zohorDate = new Date();
            zohorDate.setHours(Number(zohorMatch[1]), Number(zohorMatch[2]), 0, 0);
            const zawalStartDate = new Date(zohorDate.getTime() - 15 * 60 * 1000);
            zawalString = `${formatToTimeString(zawalStartDate)} - ${timings.Dhuhr}`;
          }
        }

        let sunriseProhibited = "—";
        if (timings.Sunrise) {
          const sunriseMatch = timings.Sunrise.match(/^(\d{1,2}):(\d{2})/);
          if (sunriseMatch) {
            const sunDate = new Date();
            sunDate.setHours(Number(sunriseMatch[1]), Number(sunriseMatch[2]), 0, 0);
            const endSunProhibited = new Date(sunDate.getTime() + 20 * 60 * 1000);
            sunriseProhibited = `${timings.Sunrise} - ${formatToTimeString(endSunProhibited)}`;
          }
        }

        let sunsetProhibited = "—";
        if (timings.Maghrib) {
          const maghribMatchForSunset = timings.Maghrib.match(/^(\d{1,2}):(\d{2})/);
          if (maghribMatchForSunset) {
            const sunsetDate = new Date();
            sunsetDate.setHours(Number(maghribMatchForSunset[1]), Number(maghribMatchForSunset[2]), 0, 0);
            const startSunsetProhibited = new Date(sunsetDate.getTime() - 20 * 60 * 1000);
            sunsetProhibited = `${formatToTimeString(startSunsetProhibited)} - ${timings.Maghrib}`;
          }
        }

        const resolvedTimes = {
          fajr: timings.Fajr.split(" ")[0],
          zohor: timings.Dhuhr.split(" ")[0],
          asr: timings.Asr.split(" ")[0],
          maghrib: timings.Maghrib.split(" ")[0],
          isha: timings.Isha.split(" ")[0],
          sunrise: timings.Sunrise.split(" ")[0],
          imsak: timings.Imsak.split(" ")[0],
          ishraq: "20 min after Sunrise",
          tahajjud: tahajjudString,
          awwabin: "After Maghrib",
          zawalTime: zawalString,
          sunriseProhibited: sunriseProhibited,
          sunsetProhibited: sunsetProhibited
        };

        setApiTimes(resolvedTimes);
        
        setCustomAzan({
          fajr: resolvedTimes.fajr,
          zohor: resolvedTimes.zohor,
          asr: resolvedTimes.asr,
          maghrib: resolvedTimes.maghrib,
          isha: resolvedTimes.isha
        });
      }
    } catch (err) {
      console.error("Failed to load Pabna timing sets:", err);
    }
  };

  useEffect(() => {
    fetchPabnaPrayerTimes();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const validateAndSetTime = (prayer, inputTime) => {
    if (!apiTimes) return;

    const inputMins = timeToMinutes(inputTime);
    let errorMessage = "";

    const limits = {
      fajr: { start: timeToMinutes(apiTimes.fajr), end: timeToMinutes(apiTimes.sunrise), label: "Fajr Start - Sunrise" },
      zohor: { start: timeToMinutes(apiTimes.zohor), end: timeToMinutes(apiTimes.asr), label: "Zohor Start - Asr" },
      asr: { start: timeToMinutes(apiTimes.asr), end: timeToMinutes(apiTimes.maghrib), label: "Asr Start - Maghrib" },
      maghrib: { start: timeToMinutes(apiTimes.maghrib), end: timeToMinutes(apiTimes.isha), label: "Maghrib Start - Isha" },
    };

    if (prayer === "isha") {
      const ishaStart = timeToMinutes(apiTimes.isha);
      const nextFajrLimit = timeToMinutes(apiTimes.fajr);
      if (inputMins < ishaStart && inputMins >= nextFajrLimit) {
        errorMessage = `ভুল সময়! ওয়াক্তের বাইরে।`;
      }
    } else {
      const bound = limits[prayer];
      if (inputMins < bound.start || inputMins > bound.end) {
        errorMessage = `ভুল সময়! ওয়াক্তের বাইরে (${formatTime12hr(apiTimes[prayer])} - ${prayer === "fajr" ? formatTime12hr(apiTimes.sunrise) : formatTime12hr(Object.values(apiTimes)[Object.keys(apiTimes).indexOf(prayer)+1])})`;
      }
    }

    setErrors(prev => ({ ...prev, [prayer]: errorMessage }));
    setCustomAzan(prev => ({ ...prev, [prayer]: inputTime }));
  };

  const getAzanTime = (prayer) => {
    if (errors[prayer] && apiTimes) return apiTimes[prayer];
    return customAzan[prayer] || (apiTimes ? apiTimes[prayer] : "");
  };

  const getJamatTime = (prayer) => {
    const azan = getAzanTime(prayer);
    if (!azan) return "—";
    if (prayer === "fajr" || prayer === "zohor" || prayer === "isha") return addMinutesToTime(azan, 30);
    if (prayer === "asr") return addMinutesToTime(azan, 15);
    if (prayer === "maghrib") return addMinutesToTime(azan, 5);
    return azan;
  };

  const getNextPrayer = () => {
    if (!apiTimes) return null;
    const now = new Date();
    const prayersList = [
      { name: "Fajr", time: getAzanTime("fajr") },
      { name: "Zohor", time: getAzanTime("zohor") },
      { name: "Asr", time: getAzanTime("asr") },
      { name: "Maghrib", time: getAzanTime("maghrib") },
      { name: "Isha", time: getAzanTime("isha") },
    ];

    for (let prayer of prayersList) {
      const match = prayer.time.match(/^(\d{1,2}):(\d{2})/);
      if (!match) continue;

      const [_, h, m] = match;
      const prayerDate = new Date();
      prayerDate.setHours(Number(h), Number(m), 0, 0);

      if (prayerDate > now) {
        const diff = prayerDate - now;
        const hours = Math.floor(diff / 1000 / 60 / 60);
        const mins = Math.floor((diff / 1000 / 60) % 60);
        
        // Formatted with leading zeros and clean colon spacer (e.g., 04h : 02m)
        const padHours = String(hours).padStart(2, "0");
        const padMins = String(mins).padStart(2, "0");
        
        return { name: prayer.name, countdown: `${padHours}h : ${padMins}m` };
      }
    }
    return { name: "Fajr (Tomorrow)", countdown: "--h : --m" };
  };

  const nextPrayer = getNextPrayer();

  return (
    <div style={styles.page}>
      <Sidebar />

      <main style={styles.main}>
        {/* ================= PREMIUM HEADER ================= */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Mosque Management System</h1>
            <p style={styles.subtitle}>Manage mosque congregation intervals, real-time automation syncing, and secure input validations.</p>
          </div>
          <div style={styles.systemStatusContainer}>
            <span style={styles.badgePulse}></span>
            <span style={styles.systemStatusText}>NODE CLUSTER ONLINE</span>
          </div>
        </div>

        {/* ================= DYNAMIC HERO BANNER ================= */}
        {apiTimes && (
          <div style={styles.premiumWidget}>
            <div style={styles.widgetMain}>
              <div style={styles.countdownCard}>
                <span style={styles.prayerBadge}>NEXT PRAYER</span>
                <div style={styles.prayerRow}>
                  <span style={styles.mosqueIcon}>🕌</span>
                  <h2 style={styles.widgetPrayerName}>{nextPrayer?.name}</h2>
                </div>
                <div style={styles.countdownTimer}>{nextPrayer?.countdown}</div>
                <span style={styles.locationTag}>📍 Sadar, Pabna</span>
              </div>
              
              <div style={styles.clockBlock}>
                <div style={styles.timeDisplay}>
                  <span style={styles.clockIcon}>🕒</span>
                  <span style={styles.timeString}>
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <div style={styles.dateDisplay}>
                  <span style={styles.calendarIcon}>📅</span>
                  <span style={styles.dateString}>
                    {currentTime.toLocaleDateString("en-BD", { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= CONTROL PANEL SECTION ================= */}
        <div style={styles.adminPanel}>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "16px", marginBottom: "24px" }}>
            <h3 style={styles.adminHeading}>⚙️ Mosque Control System (আজান পরিবর্তন প্যানেল)</h3>
            <p style={styles.adminDesc}>ওয়াক্তের বাইরের কোনো সময় ইনপুট দিলে লাল রঙের এরর দেখাবে এবং জামাত টাইম আগেরটিই বহাল রাখবে।</p>
          </div>
          <div style={styles.adminGrid}>
            {["fajr", "zohor", "asr", "maghrib", "isha"].map((prayer) => (
              <div key={prayer} style={styles.adminInputGroup}>
                <label style={styles.adminLabel}>{prayer.toUpperCase()} Azan:</label>
                <input 
                  type="time" 
                  value={customAzan[prayer]} 
                  onChange={(e) => validateAndSetTime(prayer, e.target.value)} 
                  style={{
                    ...styles.adminInput,
                    border: errors[prayer] ? "1px solid #ef4444" : "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: errors[prayer] ? "0 0 10px rgba(239, 68, 68, 0.2)" : "none"
                  }}
                />
                {errors[prayer] && <span style={styles.errorText}>⚠️ {errors[prayer]}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ================= MASTER TIMETABLE GRID ================= */}
        {apiTimes && (
          <div style={styles.pabnaTimesContainer}>
            <h3 style={styles.pabnaHeading}>📍 Mosque Schedule Telemetry & Rakat Protocol</h3>
            <div style={styles.tableResponsive}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thRow}>
                    <th style={styles.th}>Waqt (ওয়াক্ত)</th>
                    <th style={styles.th}>Mosque Azan (আজান)</th>
                    <th style={styles.th}>Jamat Starts (জামাত)</th>
                    <th style={styles.th}>Rakat & Sunnat Rules (নামাজের রাকাত ও নিয়মাবলী)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "fajr", name: "🕋 Fajr", rule: "২ রাকাত সুন্নাত (portei hobe) + ২ রাকাত ফরজ।" },
                    { id: "zohor", name: "🕌 Zohor", rule: "৪ রাকাত সুন্নাত (portei hobe) + ৪ রাকাত ফরজ + ২ রাকাত সুন্নাত (portei hobe)।" },
                    { id: "asr", name: "🕒 Asr", rule: "৪ রাকাত ফরজ (ফরজের আগে ৪ রাকাত সুন্নাত পড়লে ভালো, না পড়লে নাই)।" },
                    { id: "maghrib", name: "🌇 Maghrib", rule: "৩ রাকাত ফরজ + ২ রাকাত সুন্নাত (portei hobe)।" },
                    { id: "isha", name: "🌙 Isha", rule: "৪ রাকাত ফরজ + ২ রাকাত সুন্নাত (portei hobe) + ৩ রাকাত বেতের নামাজ (portei hobe)।" }
                  ].map((p) => (
                    <tr key={p.id} style={styles.tr}>
                      <td style={styles.tdName}>{p.name}</td>
                      <td style={styles.tdTime}>{formatTime12hr(getAzanTime(p.id))}</td>
                      <td style={styles.tdJamat}>{formatTime12hr(getJamatTime(p.id))}</td>
                      <td style={styles.tdRule}>{p.rule}</td>
                    </tr>
                  ))}
                  <tr style={styles.tr}>
                    <td style={styles.tdName}>⭐ Tarabih</td>
                    <td style={styles.tdTime}>—</td>
                    <td style={{ ...styles.tdJamat, color: "#f59e0b" }}>After Isha Jamat</td>
                    <td style={styles.tdRule}>২০ রাকাত তারাবিহ নামাজ (রমজান মাসে ইশার সুন্নাতের পর পড়তে হয়)।</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Additional Nafl Layout */}
            <div style={{...styles.pabnaGrid, marginTop: "32px"}}>
              <div style={styles.cardStyle}>
                <span style={styles.pabnaCardLabel}>🌙 Sehri End</span>
                <h3 style={styles.pabnaCardValue}>{formatTime12hr(apiTimes.imsak)}</h3>
              </div>
              <div style={styles.cardStyle}>
                <span style={styles.pabnaCardLabel}>🌅 Sunrise</span>
                <h3 style={styles.pabnaCardValue}>{formatTime12hr(apiTimes.sunrise)}</h3>
              </div>
              <div style={styles.cardStyle}>
                <span style={styles.pabnaCardLabel}>☀️ Ishraq</span>
                <h3 style={{...styles.pabnaCardValue, color: "#10b981"}}>{apiTimes.ishraq}</h3>
              </div>
              <div style={styles.cardStyle}>
                <span style={styles.pabnaCardLabel}>🌌 Tahajjud (Calculated)</span>
                <h3 style={{...styles.pabnaCardValue, color: "#a855f7"}}>{formatTime12hr(apiTimes.tahajjud)}</h3>
              </div>
              <div style={styles.cardStyle}>
                <span style={styles.pabnaCardLabel}>🌤️ Awwabin</span>
                <h3 style={styles.pabnaCardValue}>{apiTimes.awwabin}</h3>
              </div>
            </div>
          </div>
        )}

        {/* ================= PROHIBITED TIMES SECTION ================= */}
        {apiTimes && (
          <div style={styles.prohibitedContainer}>
            <h3 style={styles.prohibitedHeading}>⚠️ Prohibited Prayer Windows (নামাজ পড়া নিষেধ)</h3>
            <div style={styles.prohibitedGrid}>
              <div style={styles.prohibitedCard}>
                <span style={styles.prohibitedLabel}>🌅 Sunrise Period (সূর্যোদয় কাল)</span>
                <h3 style={styles.prohibitedValue}>{formatTime12hr(apiTimes.sunriseProhibited.split(" - ")[0])} - {formatTime12hr(apiTimes.sunriseProhibited.split(" - ")[1])}</h3>
                <p style={styles.prohibitedDesc}>সূর্য ওঠার পর ২০ মিনিট নামাজ পড়া নিষিদ্ধ।</p>
              </div>
              <div style={styles.prohibitedCard}>
                <span style={styles.prohibitedLabel}>☀️ Zawal Meridian (ঠিক মাথার ওপর)</span>
                <h3 style={styles.prohibitedValue}>{formatTime12hr(apiTimes.zawalTime.split(" - ")[0])} - {formatTime12hr(apiTimes.zawalTime.split(" - ")[1])}</h3>
                <p style={styles.prohibitedDesc}>সূর্য ঠিক মাথার ওপর থাকার সময় (জোহরের ঠিক ১৫ মিনিট পূর্ব পর্যন্ত)।</p>
              </div>
              <div style={styles.prohibitedCard}>
                <span style={styles.prohibitedLabel}>🌇 Sunset Period (সূর্যাস্ত কাল)</span>
                <h3 style={styles.prohibitedValue}>{formatTime12hr(apiTimes.sunsetProhibited.split(" - ")[0])} - {formatTime12hr(apiTimes.sunsetProhibited.split(" - ")[1])}</h3>
                <p style={styles.prohibitedDesc}>মাগরিবের আজানের ঠিক ২০ মিনিট পূর্ব থেকে সূর্যাস্ত পর্যন্ত।</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* 💎 Premium Cyber-Glassmorphism UI Engine */
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#0b0f19",
    color: "#f8fafc",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  main: { flex: 1, padding: "32px", maxWidth: "1600px", margin: "0 auto", width: "100%" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
  },
  title: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#ffffff", letterSpacing: "-0.5px" },
  subtitle: { color: "#64748b", fontSize: "14px", marginTop: "4px" },
  
  systemStatusContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(16, 185, 129, 0.05)",
    border: "1px solid rgba(16, 185, 129, 0.15)",
    padding: "8px 16px",
    borderRadius: "20px",
  },
  badgePulse: {
    width: "6px",
    height: "6px",
    backgroundColor: "#10b981",
    borderRadius: "50%",
    boxShadow: "0 0 10px #10b981",
  },
  systemStatusText: { color: "#10b981", fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em" },

  premiumWidget: {
    background: "rgba(15, 22, 42, 0.6)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.04)",
    padding: "24px 32px",
    borderRadius: "24px",
    marginBottom: "32px",
    boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.5)",
  },
  widgetMain: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  countdownCard: {
    background: "linear-gradient(135deg, #241442 0%, #161033 100%)",
    border: "1px solid rgba(147, 51, 234, 0.2)",
    borderRadius: "20px",
    padding: "20px 32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    minWidth: "280px"
  },
  prayerBadge: {
    background: "rgba(147, 51, 234, 0.2)",
    color: "#c084fc",
    padding: "4px 10px",
    borderRadius: "30px",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.05em",
    marginBottom: "10px"
  },
  prayerRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "4px"
  },
  mosqueIcon: { fontSize: "22px" },
  widgetPrayerName: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#ffffff" },
  countdownTimer: {
    fontSize: "36px",
    fontWeight: "800",
    color: "#38bdf8",
    letterSpacing: "-0.5px",
    fontFamily: "monospace",
    marginTop: "2px"
  },
  locationTag: { fontSize: "11px", color: "#94a3b8", marginTop: "8px" },
  
  clockBlock: { 
    display: "flex", 
    flexDirection: "column", 
    alignItems: "flex-end",
    gap: "8px"
  },
  timeDisplay: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  clockIcon: { fontSize: "18px", color: "#64748b" },
  timeString: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#38bdf8",
    letterSpacing: "0.5px"
  },
  dateDisplay: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  calendarIcon: { fontSize: "14px", color: "#64748b" },
  dateString: {
    fontSize: "13px",
    color: "#94a3b8",
    fontWeight: "500"
  },

  adminPanel: {
    background: "rgba(15, 23, 42, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.04)",
    padding: "24px",
    borderRadius: "24px",
    marginBottom: "32px",
  },
  adminHeading: { margin: 0, fontSize: "16px", fontWeight: "700", color: "#60a5fa" },
  adminDesc: { margin: "4px 0 0 0", fontSize: "12px", color: "#64748b" },
  adminGrid: { display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "16px" },
  adminInputGroup: { display: "flex", flexDirection: "column", gap: "6px", flex: "1 1 200px" },
  adminLabel: { fontSize: "11px", fontWeight: "700", color: "#94a3b8" },
  adminInput: {
    backgroundColor: "#0f172a",
    borderRadius: "12px",
    padding: "12px",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
  },
  errorText: { color: "#f87171", fontSize: "11px", marginTop: "4px" },

  pabnaTimesContainer: {
    background: "rgba(15, 23, 42, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.04)",
    padding: "28px",
    borderRadius: "24px",
    marginBottom: "32px",
  },
  pabnaHeading: { margin: "0 0 20px 0", fontSize: "15px", fontWeight: "700", color: "#94a3b8" },
  tableResponsive: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  thRow: { borderBottom: "1px solid rgba(255, 255, 255, 0.06)" },
  th: { padding: "14px 16px", color: "#64748b", fontSize: "12px", fontWeight: "700", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid rgba(255, 255, 255, 0.04)" },
  tdName: { padding: "16px 16px", fontWeight: "700", color: "#ffffff", fontSize: "14px" },
  tdTime: { padding: "16px 16px", color: "#3b82f6", fontWeight: "700", fontSize: "14px" },
  tdJamat: { padding: "16px 16px", color: "#10b981", fontWeight: "700", fontSize: "14px" },
  tdRule: { padding: "16px 16px", color: "#94a3b8", fontSize: "13px" },

  pabnaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  },
  cardStyle: {
    background: "#0f172a",
    border: "1px solid rgba(255, 255, 255, 0.02)",
    padding: "20px",
    borderRadius: "16px",
    textAlign: "center",
  },
  pabnaCardLabel: { fontSize: "11px", color: "#64748b", fontWeight: "600", display: "block", marginBottom: "8px" },
  pabnaCardValue: { margin: 0, fontSize: "18px", fontWeight: "700", color: "#ffffff" },

  prohibitedContainer: {
    background: "rgba(239, 68, 68, 0.01)",
    border: "1px solid rgba(239, 68, 68, 0.1)",
    padding: "28px",
    borderRadius: "24px",
  },
  prohibitedHeading: { margin: "0 0 20px 0", fontSize: "14px", fontWeight: "700", color: "#f87171" },
  prohibitedGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" },
  prohibitedCard: { background: "#0f172a", border: "1px solid rgba(239, 68, 68, 0.05)", padding: "20px", borderRadius: "16px" },
  prohibitedLabel: { fontSize: "11px", color: "#94a3b8", fontWeight: "600", display: "block", marginBottom: "6px" },
  prohibitedValue: { margin: "0 0 6px 0", fontSize: "20px", fontWeight: "800", color: "#f87171" },
  prohibitedDesc: { margin: 0, fontSize: "12px", color: "#64748b" },
};

export default PrayerTimes;