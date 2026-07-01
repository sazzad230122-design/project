import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { io } from "socket.io-client";

/* ================= SOCKET ================= */
const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  reconnection: true,
});

/* ================= GEOGRAPHY ARCHITECTURE ================= */
const BD_GEOGRAPHY = {
  Dhaka: {
    Dhaka: ["Sadar", "Mirpur", "Dhanmondi", "Gulshan", "Uttara", "Motijheel", "Paltan", "Tejgaon", "Ramna", "Savar", "Dhamrai", "Dohar", "Keraniganj", "Nawabganj"],
    Gazipur: ["Sadar", "Kaliakair", "Kaliganj", "Kapasia", "Sreepur"],
    Narayanganj: ["Sadar", "Araihazar", "Bandar", "Rupganj", "Sonargaon"],
    Tangail: ["Sadar", "Basail", "Bhuapur", "Delduar", "Ghatail", "Gopalpur", "Kalihati", "Madhupur", "Mirzapur", "Nagarpur", "Sakhipur", "Dhanbari"],
    Faridpur: ["Sadar", "Alfadanga", "Bhanga", "Boalmari", "Charbhadrasan", "Madukhali", "Nagarkanda", "Sadarpur", "Saltha"],
    Manikganj: ["Sadar", "Singair", "Saturia", "Daulatpur", "Ghior", "Harirampur", "Shibalaya"],
    Munshiganj: ["Sadar", "Tongibari", "Louhajang", "Srinagar", "Sirajdikhan", "Gazaria"],
    Narshingdi: ["Sadar", "Belabo", "Monohardi", "Palash", "Raipura", "Shibpur"],
    Rajbari: ["Sadar", "Baliakandi", "Goalandaghat", "Pangsha", "Kalukhali"],
    Gopalganj: ["Sadar", "Kashiani", "Kotalipara", "Muksudpur", "Tungipara"],
    Madaripur: ["Sadar", "Kalkini", "Rajoir", "Shibchar"],
    Shariatpur: ["Sadar", "Damudya", "Gosairhat", "Naria", "Zajira", "Bhedarganj"],
    Kishoreganj: ["Sadar", "Bhairab", "Bajitpur", "Hossainpur", "Itna", "Karimganj", "Katiadi", "Kuliarchar", "Mithamain", "Nikli", "Pakundia", "Tarail"]
  },
  Rajshahi: {
    Pabna: ["Sadar", "Ishwardi", "Santhia", "Sujanagar", "Chatmohar", "Bera", "Atgharia", "Bhangura", "Faridpur"],
    Rajshahi: ["Boalia", "Motihar", "Rajpara", "Shah Makhdum", "Paba", "Godagari", "Bagha", "Charghat", "Durgapur", "Bagmara", "Mohanpur", "Tanore"],
    Bogra: ["Sadar", "Shajahanpur", "Sherpur", "Gabtali", "Kahaloo", "Dhunat", "Nandigram", "Sariakandi", "Sonatala", "Adamdighi", "Dupchanchia", "Shibganj"],
    Naogaon: ["Sadar", "Patnitala", "Mahadevpur", "Dhamoirhat", "Atrai", "Badalgachhi", "Manda", "Niamatpur", "Sapahar", "Raninagar", "Porsha"],
    Natore: ["Sadar", "Singra", "Gurudaspur", "Baraigram", "Bagatipara", "Lalpur", "Naldanga"],
    Sirajganj: ["Sadar", "Shahjadpur", "Ullahpara", "Belkuchi", "Chauhali", "Kamarkhanda", "Kazipur", "Rayganj", "Tarash"],
    ChaiNawabganj: ["Sadar", "Bholahat", "Gomastapur", "Nachole", "Shibganj"],
    Joypurhat: ["Sadar", "Akkelpur", "Kalai", "Khetlal", "Panchbibi"]
  },
  Chittagong: {
    Chittagong: ["Panchlaish", "Double Mooring", "Hathazari", "Patiya", "Sitakunda", "Raozan", "Anwara", "Banshkhali", "Boalkhali", "Chandanash", "Fatickchhari", "Lohagara", "Mirsharai", "Rangunia", "Sandwip"],
    CoxsBazar: ["Sadar", "Ukhiya", "Teknaf", "Ramu", "Chakaria", "Maheshkhali", "Kutubdia", "Pekua"],
    Comilla: ["Sadar", "Laksam", "Burichang", "Choudagram", "Daudkandi", "Barura", "Brahmanpara", "Chandina", "Debidwar", "Homna", "Muradnagar", "Nangalkot", "Titas", "Meghna", "Monohargonj"],
    Feni: ["Sadar", "Chagalnaiya", "Parshuram", "Sonagazi", "Daganbhuiyan", "Fulgazi"],
    Brahmanbaria: ["Sadar", "Kasba", "Nabinagar", "Sarail", "Ashuganj", "Bancharampur", "Bijoynagar", "Nasirnagar"],
    Chandpur: ["Sadar", "Haijganj", "Haimchar", "Haziganj", "Kachua", "Matlab North", "Matlab South", "Shahrasti"],
    Lakshmipur: ["Sadar", "Kamalnagar", "Raipur", "Ramganj", "Ramgati"],
    Noakhali: ["Sadar", "Begumganj", "Chatkhil", "Companiganj", "Hatiya", "Senbagh", "Sonaimuri", "Subarnachar", "Kabirhat"],
    Khagrachhari: ["Sadar", "Dighinala", "Lakshmichhari", "Mahalchhari", "Manikchhari", "Matiranga", "Panchhari", "Ramgarh"],
    Rangamati: ["Sadar", "Bagaichhari", "Barkal", "Kawkhali", "Belaichhari", "Kaptai", "Juraichhari", "Langadu", "Naniarchar", "Rajasthali"],
    Bandarban: ["Sadar", "Ali Kadam", "Alikadam", "Lama", "Naikhongchhari", "Rowangchhari", "Ruma", "Thanchi"]
  },
  Khulna: {
    Khulna: ["Sadar", "Daulatpur", "Khalishpur", "Phultala", "Dumuria", "Batiaghata", "Dacope", "Dighalia", "Koyra", "Paikgachha", "Rupsha"],
    Jessore: ["Sadar", "Jhikargacha", "Chowgacha", "Abhaynagar", "Bagherpara", "Keshabpur", "Manirampur", "Sharsha"],
    Satkhira: ["Sadar", "Shyamnagar", "Kaliganj", "Ashassuni", "Debhata", "Kalaroa", "Tala"],
    Kushtia: ["Sadar", "Kumarkhali", "Bheramara", "Mirpur", "Daulatpur", "Khoksa"],
    Bagerhat: ["Sadar", "Chitalmari", "Fakirhat", "Kachua", "Mollahat", "Mongla", "Morrelganj", "Rampal", "Sarankhola"],
    Jhenaidah: ["Sadar", "Harinakunda", "Kaliganj", "Kotchandpur", "Maheshpur", "Shailkupa"],
    Magura: ["Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
    Meherpur: ["Sadar", "Gangni", "Mujibnagar"],
    Narail: ["Sadar", "Kalia", "Lohagara"],
    Chuadanga: ["Sadar", "Alamdanga", "Damurhuda", "Jibannagar"]
  },
  Sylhet: {
    Sylhet: ["Sadar", "Beanibazar", "Golapganj", "Fenchuganj", "Balaganj", "Bishwanath", "Companiganj", "Gowainghat", "Jaintiapur", "Kanaighat", "Zakiganj", "South Surma"],
    Moulvibazar: ["Sadar", "Sreemangal", "Kulaura", "Kamalganj", "Barlekha", "Juri", "Rajnagar"],
    Habiganj: ["Sadar", "Nabiganj", "Madhabpur", "Bahubal", "Azhairganj", "Baniachong", "Chunarughat", "Lakhai", "Shayestaganj"],
    Sunamganj: ["Sadar", "Chhatak", "Jagannathpur", "Bishwamandarpur", "Derai", "Dharampasha", "Dowarabazar", "Jamalganj", "Sullah", "Tahirpur", "Shantiganj"]
  },
  Barisal: {
    Barisal: ["Sadar", "Bakerganj", "Babuganj", "Gournadi", "Agailjhara", "Banaripara", "Gaurnadi", "Hizla", "Mehendiganj", "Muladi", "Wazirpur"],
    Ptuakhali: ["Sadar", "Galachipa", "Kalapara", "Bauphal", "Dashmina", "Dumki", "Mirzaganj", "Rangabali"],
    Bhola: ["Sadar", "Char Fasson", "Lalmohan", "Borhanuddin", "Daulatkhan", "Monpura", "Tazumuddin"],
    Barguna: ["Sadar", "Amtali", "Bamna", "Betagi", "Patharghata", "Taltali"],
    Jhalokati: ["Sadar", "Kathalia", "Nalchity", "Rajapur"],
    Pirojpur: ["Sadar", "Bhandaria", "Kawkhali", "Mathbaria", "Nazirpur", "Nesarabad", "Zianagar"]
  },
  Rangpur: {
    Rangpur: ["Sadar", "Mithapukur", "Pirganj", "Badarganj", "Gangachara", "Kaunia", "Pirgachha", "Taraganj"],
    Dinajpur: ["Sadar", "Parbatipur", "Phulbari", "Birganj", "Nawabganj", "Biral", "Bochaganj", "Chirirbandar", "Ghoraghat", "Hakimpur", "Kaharole", "Khansama"],
    Gaibandha: ["Sadar", "Gobindaganj", "Palashbari", "Sundarganj", "Phulchhari", "Sadullapur", "Saghata"],
    Kurigram: ["Sadar", "Bhurungamari", "Chilmari", "Phulbari", "Rajarhat", "Rajibpur", "Roumari", "Nageshwari", "Ulipur"],
    Lalmonirhat: ["Sadar", "Aditmari", "Hatibandha", "Kaliganj", "Patgram"],
    Nilphamari: ["Sadar", "Dimla", "Domar", "Jaldhaka", "Kishoreganj", "Saidpur"],
    Panchagarh: ["Sadar", "Atwari", "Boda", "Debiganj", "Tetulia"],
    Thakurgaon: ["Sadar", "Baliadangi", "Haripur", "Pirganj", "Ranisankail"]
  },
  Mymensingh: {
    Mymensingh: ["Sadar", "Gaffargaon", "Ishwarganj", "Muktagachha", "Bhaluka", "Dhobaura", "Haluaghat", "Fulbaria", "Gouripur", "Nandail", "Phulpur", "TaraKanda"],
    Jamalpur: ["Sadar", "Sarishabari", "Dewanganj", "Madarganj", "Baksiganj", "Islampur", "Melandaha"],
    Netrokona: ["Sadar", "Mohanganj", "Durgapur", "Kendua", "Atpara", "Barhatta", "Kalmakanda", "Madan", "Purbadhala", "Khaliajuri"],
    Sherpur: ["Sadar", "Jhenaigati", "Nakla", "Nalitabari", "Sreebardi"]
  }
};

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [usersCount, setUsersCount] = useState(0);
  const [donationTotal, setDonationTotal] = useState(0);
  const [expenseTotal, setExpenseTotal] = useState(0);
  const [noticeCount, setNoticeCount] = useState(0);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentTime, setCurrentTime] = useState(new Date());

  // Cascading Location States (Fallback to Rajshahi -> Pabna -> Sadar)
  const [selectedDivision, setSelectedDivision] = useState(localStorage.getItem("mosque_division") || "Rajshahi");
  const [selectedDistrict, setSelectedDistrict] = useState(localStorage.getItem("mosque_district") || "Pabna");
  const [selectedUpazila, setSelectedUpazila] = useState(localStorage.getItem("mosque_upazila") || "Sadar");

  const [prayerTimes, setPrayerTimes] = useState(null);
  
  // Objectified structure for premium countdown breakdown
  const [nextPrayer, setNextPrayer] = useState({ 
    name: "Loading...", 
    hours: "00", 
    minutes: "00" 
  });

  const balance = donationTotal - expenseTotal;
  const totalTurnover = donationTotal + expenseTotal;
  const donationPercentage = totalTurnover > 0 ? Math.round((donationTotal / totalTurnover) * 100) : 0;
  const expensePercentage = totalTurnover > 0 ? Math.round((expenseTotal / totalTurnover) * 100) : 0;
  
  let financialHealth = "Stable";
  let healthColor = "#38bdf8";
  if (donationTotal > 0) {
    const ratio = balance / donationTotal;
    if (ratio > 0.5) { financialHealth = "Optimal (Excellent)"; healthColor = "#10b981"; }
    else if (ratio >= 0.2) { financialHealth = "Good (Balanced)"; healthColor = "#34d399"; }
    else if (ratio >= 0) { financialHealth = "Moderate"; healthColor = "#fbbf24"; }
    else { financialHealth = "Action Required"; healthColor = "#f43f5e"; }
  }

  useEffect(() => {
    getUsers();
    getDonations();
    getExpenses();
    getNotices();
    
    const clockTimer = setInterval(() => setCurrentTime(new Date()), 1000);

    socket.on("donationUpdated", () => getDonations());
    socket.on("new-notice", () => getNotices());
    socket.on("delete-notice", () => getNotices());
    socket.on("notification", (data) => toast.success(`${data.title} - ${data.message}`));

    return () => {
      clearInterval(clockTimer);
      socket.off("donationUpdated");
      socket.off("notification");
      socket.off("new-notice");
      socket.off("delete-notice");
    };
  }, []);

  // Fetch prayer times dynamically when District changes
  useEffect(() => {
    fetchPrayerTimes(selectedDistrict);
  }, [selectedDistrict]);

  // Live Next Prayer Countdown Engine (Tracks only hours and minutes)
  useEffect(() => {
    if (!prayerTimes) return;

    const countdownTimer = setInterval(() => {
      const now = new Date();
      const prayers = [
        { name: "Fajr", time: prayerTimes.Fajr },
        { name: "Johor", time: prayerTimes.Dhuhr }, // Standardized Dhuhr payload node mapping to Johor display
        { name: "Asr", time: prayerTimes.Asr },
        { name: "Maghrib", time: prayerTimes.Maghrib },
        { name: "Isha", time: prayerTimes.Isha },
      ];

      let next = null;
      let minDiff = Infinity;
      let targetTime = null;

      prayers.forEach((p) => {
        const parts = p.time.split(":");
        const hours = parts[0];
        const minutes = parts[1];
        const pDate = new Date(now);
        pDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

        let diff = pDate - now;
        if (diff > 0 && diff < minDiff) {
          minDiff = diff;
          next = p.name;
          targetTime = pDate;
        }
      });
      if (!next) {
        next = "Fajr";
        const parts = prayers[0].time.split(":");
        const hours = parts[0];
        const minutes = parts[1];
        targetTime = new Date(now);
        targetTime.setDate(now.getDate() + 1);
        targetTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        minDiff = targetTime - now;
      }

      const hoursLeft = String(Math.floor((minDiff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
      const minsLeft = String(Math.floor((minDiff / (1000 * 60)) % 60)).padStart(2, "0");

      setNextPrayer({
        name: next,
        hours: hoursLeft,
        minutes: minsLeft
      });
    }, 1000);
    return () => clearInterval(countdownTimer);
  }, [prayerTimes]);
  const fetchPrayerTimes = async (city) => {
    try {
      const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Bangladesh&method=1`);
      const data = await res.json();
      if (data.code === 200) {
        setPrayerTimes(data.data.timings);
      }
    } catch (err) {
      console.error("Failed to load Bangladesh Prayer API", err);
    }
  };
  // Cascading Location Structural Logic Handlers
  const handleDivisionChange = (e) => {
    const div = e.target.value;
    const firstDistrict = Object.keys(BD_GEOGRAPHY[div])[0];
    const firstUpazila = BD_GEOGRAPHY[div][firstDistrict][0];
    setSelectedDivision(div);
    setSelectedDistrict(firstDistrict);
    setSelectedUpazila(firstUpazila);
    localStorage.setItem("mosque_division", div);
    localStorage.setItem("mosque_district", firstDistrict);
    localStorage.setItem("mosque_upazila", firstUpazila);
  };
  const handleDistrictChange = (e) => {
    const dist = e.target.value;
    const firstUpazila = BD_GEOGRAPHY[selectedDivision][dist][0];
    setSelectedDistrict(dist);
    setSelectedUpazila(firstUpazila);
    localStorage.setItem("mosque_district", dist);
    localStorage.setItem("mosque_upazila", firstUpazila);
    toast.success(`Location Synced with ${dist}`);
  };
  const handleUpazilaChange = (e) => {
    const upa = e.target.value;
    setSelectedUpazila(upa);
    localStorage.setItem("mosque_upazila", upa);
  };
  const getUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsersCount(data?.data?.length || 0);
    } catch (err) {
      toast.error("Users load failed");
    } finally {
      setLoading(false);
    }
  };
  const getDonations = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/donations/total", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setDonationTotal(Number(data.total || 0));
    } catch (err) {
      toast.error("Donation load failed");
    }
  };
  const getExpenses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/expenses/total");
      const data = await res.json();
      if (data.success) setExpenseTotal(data.totalExpenses || 0);
    } catch (err) {
      console.log(err);
    }
  };
  const getNotices = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notices");
      const data = await res.json();
      if (data.success) {
        setNotices(data.data);
        setNoticeCount(data.data.length);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const formatTime12 = (time24) => {
    if (!time24) return "..:..";
    const parts = time24.split(":");
    const hours = parts[0];
    const minutes = parts[1];
    const h = parseInt(hours);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${String(h12).padStart(2, "0")}:${minutes} ${ampm}`;
  };
  return (
    <div style={styles.page}>
      <Sidebar />
      <div style={styles.main}>
        {/* ================= MODERN NAVBAR HEADER ================= */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.mainTitle}>Dashboard</h1>
            <p style={styles.subTitle}>Mosque Management System</p>
          </div>
          {/* Real-time Widget & Cascade Location Dropdowns */}
          <div style={styles.realtimeWidget}>
            <div style={styles.clockBlock}>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#38bdf8" }}>
                🕒 {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span style={{ fontSize: "11px", color: "#94a3b8" }}>
                📅 {currentTime.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <div style={styles.locationDivider}></div>
            {/* Extended Multi-tier Cascading Selectors */}
            <div style={styles.geoSelectorContainer}>
              <div style={styles.selectorItem}>
                <label style={styles.selectorLabel}>Division</label>
                <select value={selectedDivision} onChange={handleDivisionChange} style={styles.locationSelect}>
                  {Object.keys(BD_GEOGRAPHY).map((div) => (
                    <option key={div} value={div} style={styles.selectOption}>{div}</option>
                  ))}
                </select>
              </div>
              <div style={styles.selectorItem}>
                <label style={styles.selectorLabel}>District</label>
                <select value={selectedDistrict} onChange={handleDistrictChange} style={styles.locationSelect}>
                  {Object.keys(BD_GEOGRAPHY[selectedDivision]).map((dist) => (
                    <option key={dist} value={dist} style={styles.selectOption}>{dist}</option>
                  ))}
                </select>
              </div>
              <div style={styles.selectorItem}>
                <label style={styles.selectorLabel}>Upazila</label>
                <select value={selectedUpazila} onChange={handleUpazilaChange} style={styles.locationSelect}>
                  {BD_GEOGRAPHY[selectedDivision][selectedDistrict].map((upa) => (
                    <option key={upa} value={upa} style={styles.selectOption}>{upa}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
        {/* ================= PRAYER MODULE ROW ================= */}
        <div style={styles.prayerRow}>
          {/* Countdown Card (Upgraded UI with custom requested 4h : 02m template format) */}
          <div style={styles.countdownCard}>
            <span style={styles.prayerBadge}>Next Prayer</span>
            <h2 style={styles.prayerActiveName}> {nextPrayer.name === "Johor" ? "🕌 Johor" : `🕌 ${nextPrayer.name}`}</h2>
            
            {/* Dynamic Segmented Premium Render Wrapper */}
            <div style={styles.countdownTimerContainer}>
              <span style={styles.timeDigit}>{nextPrayer.hours}h</span>
              <span style={styles.timeSpacer}>:</span>
              <span style={styles.timeDigit}>{nextPrayer.minutes}m</span>
            </div>

            <span style={{ fontSize: "11px", color: "#a7f3d0", marginTop: "12px", fontWeight: "500", letterSpacing: "0.3px" }}>
              📍 {selectedUpazila}, {selectedDistrict}
            </span>
          </div>
          {/* Times Grid */}
          <div style={styles.prayerTimesGrid}>
            <div style={styles.timeBox}>
              <span style={styles.timeLabel}>Fajr</span>
              <span style={styles.timeValue}>{formatTime12(prayerTimes?.Fajr)}</span>
            </div>
            <div style={{ ...styles.timeBox, borderColor: "rgba(56, 189, 248, 0.2)" }}>
              <span style={{ ...styles.timeLabel, color: "#38bdf8" }}>Johor</span>
              <span style={styles.timeValue}>{formatTime12(prayerTimes?.Dhuhr)}</span>
            </div>
            <div style={styles.timeBox}>
              <span style={styles.timeLabel}>Asr</span>
              <span style={styles.timeValue}>{formatTime12(prayerTimes?.Asr)}</span>
            </div>
            <div style={styles.timeBox}>
              <span style={styles.timeLabel}>Maghrib</span>
              <span style={styles.timeValue}>{formatTime12(prayerTimes?.Maghrib)}</span>
            </div>
            <div style={styles.timeBox}>
              <span style={styles.timeLabel}>Isha</span>
              <span style={styles.timeValue}>{formatTime12(prayerTimes?.Isha)}</span>
            </div>
            <div style={{ ...styles.timeBox, background: "rgba(16, 185, 129, 0.1)", borderColor: "rgba(16, 185, 129, 0.2)" }}>
              <span style={{ ...styles.timeLabel, color: "#34d399" }}>Jumu'ah</span>
              <span style={{ ...styles.timeValue, color: "#4ade80" }}>01:30 PM</span>
            </div>
          </div>
        </div>
        {/* Welcome Premium Card */}
        <div style={styles.welcome}>
          <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
            <h2 style={styles.welcomeTitle}>
              👋 Welcome Back, <span style={{ color: "#ffffff", textShadow: "0 0 10px rgba(255,255,255,0.2)" }}>{user?.name || "Admin"}</span>
            </h2>
            <p style={{ ...styles.welcomeText, margin: "10px auto 0 auto" }}>
              Here is your overview of the mosque's real-time activities, management updates and financial statistics.
            </p>
          </div>
          <div style={styles.welcomePattern}></div>
        </div>
        {/* Crypto/Fintech Style Financial Summary Row */}
        <div style={styles.summaryRow}>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Total Income</span>
            <span style={{ ...styles.summaryVal, color: "#10b981" }}>{donationTotal.toLocaleString()} ৳</span>
          </div>
          <div style={styles.summaryDivider}></div>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Total Expense</span>
            <span style={{ ...styles.summaryVal, color: "#f43f5e" }}>{expenseTotal.toLocaleString()} ৳</span>
          </div>
          <div style={styles.summaryDivider}></div>
          <div style={styles.summaryItem}>
            <span style={styles.summaryLabel}>Net Balance</span>
            <span style={{ ...styles.summaryVal, color: balance >= 0 ? "#34d399" : "#f87171" }}>
              {balance.toLocaleString()} ৳
            </span>
          </div>
        </div>
        {/* Advanced Grid Stats */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={{ ...styles.iconWrapper, background: "rgba(56,189,248,0.1)", color: "#38bdf8" }}>👥</div>
            <h3 style={styles.cardLabel}>Total Users</h3>
            <h1 style={styles.blue}>{loading ? "..." : usersCount}</h1>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.iconWrapper, background: "rgba(74,222,128,0.1)", color: "#4ade80" }}>💰</div>
            <h3 style={styles.cardLabel}>Total Donations</h3>
            <h1 style={styles.green}>{donationTotal.toLocaleString()} ৳</h1>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.iconWrapper, background: "rgba(249,115,22,0.1)", color: "#f97316" }}>📢</div>
            <h3 style={styles.cardLabel}>Active Notices</h3>
            <h1 style={styles.orange}>{noticeCount}</h1>
          </div>
          <div style={styles.card}>
            <div style={{ ...styles.iconWrapper, background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>💸</div>
            <h3 style={styles.cardLabel}>Total Expenses</h3>
            <h1 style={styles.red}>{expenseTotal.toLocaleString()} ৳</h1>
          </div>
        </div>
        {/* Split Section Layout */}
        <div style={styles.splitSection}>
          <div style={styles.splitBox}>
            <h2 style={styles.sectionTitle}>📢 Latest Announcements</h2>
            <div style={styles.listContainer}>
              {notices.length === 0 ? (
                <div style={styles.emptyCard}>No Notices Available</div>
              ) : (
                notices.slice(0, 5).map((notice) => (
                  <div key={notice._id} style={styles.listCard}>
                    <div style={styles.listCardContent}>
                      <h4 style={styles.listCardTitle}>{notice.title}</h4>
                      <p style={styles.listCardDesc}>{notice.content}</p>
                    </div>
                    <small style={styles.listCardDate}>{new Date(notice.createdAt).toLocaleDateString()}</small>
                  </div>
                ))
              )}
            </div>
          </div>
          {/* Robust Financial Analytics */}
          <div style={{ ...styles.splitBox, ...styles.robustAnalyticsContainer }}>
            <div style={styles.chartHeader}>
              <div>
                <span style={styles.chartRatioText}>Financial Dynamics Assessment</span>
                <div style={styles.ratioSub}>Real-time liquidity and reserve allocation analytics</div>
              </div>
              <div style={{ ...styles.badgePremium, color: healthColor, borderColor: `${healthColor}40`, background: `${healthColor}15` }}>
                Index: {financialHealth}
              </div>
            </div>
            <div style={styles.chartVisualSection}>
              <div style={styles.progressLabelRow}>
                <span style={{ color: "#4ade80" }}>Donations Base ({donationPercentage}%)</span>
                <span style={{ color: "#f43f5e" }}>Post-Expenses Drag ({expensePercentage}%)</span>
              </div>
              <div style={styles.premiumTrack}>
                <div style={{ ...styles.premiumFill, width: `${donationPercentage}%`, background: "linear-gradient(90deg, #059669 0%, #10b981 100%)", boxShadow: "0 0 15px rgba(16,185,129,0.4)" }}></div>
                <div style={{ ...styles.premiumFill, width: `${expensePercentage}%`, background: "linear-gradient(90deg, #e11d48 0%, #f43f5e 100%)", boxShadow: "0 0 15px rgba(244,63,94,0.4)" }}></div>
              </div>
            </div>
            <div style={styles.robustGrid}>
              <div style={{ ...styles.robustCardItem, borderLeft: "4px solid #10b981" }}>
                <span style={styles.robustCardLabel}>Inflow Stream</span>
                <div style={styles.robustCardVal}>{donationTotal.toLocaleString()} <span style={styles.currency}>৳</span></div>
                <div style={styles.robustCardSub}>Gross structural donation incoming</div>
              </div>

              <div style={{ ...styles.robustCardItem, borderLeft: "4px solid #f43f5e" }}>
                <span style={styles.robustCardLabel}>Outflow Velocity</span>
                <div style={styles.robustCardVal}>{expenseTotal.toLocaleString()} <span style={styles.currency}>৳</span></div>
                <div style={styles.robustCardSub}>Operational & maintenance costs</div>
              </div>
            </div>

            <div style={styles.futuristicFooterBox}>
              <div style={styles.footerFlex}>
                <div>
                  <div style={styles.footerLabel}>Available Liquid Reserve</div>
                  <div style={styles.footerSubText}>Net capital available for institutional scaling.</div>
                </div>
                <div style={styles.footerStatBlock}>
                  <div style={{ ...styles.footerMainValue, color: balance >= 0 ? "#34d399" : "#f87171" }}>
                    {balance.toLocaleString()} ৳
                  </div>
                  <div style={styles.percentageIndicator}>
                    Net Delta Rate: {totalTurnover > 0 ? Math.round((balance / totalTurnover) * 100) : 0}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
export default Dashboard;
/* 💎 Cyber-Glassmorphism Premium Style Guide */
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "radial-gradient(circle at top right, #0f172a, #020617)",
    color: "#f8fafc",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  main: { flex: 1, padding: "40px", maxWidth: "1400px", margin: "0 auto", width: "100%" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "35px",
  },
  mainTitle: { margin: 0, fontSize: "32px", fontWeight: "800", letterSpacing: "-1px" },
  subTitle: { color: "#64748b", fontSize: "14px", marginTop: "4px" },
  realtimeWidget: {
    display: "flex",
    alignItems: "center",
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    padding: "10px 20px",
    borderRadius: "16px",
    gap: "15px",
  },
  clockBlock: { display: "flex", flexDirection: "column", textAlign: "right" },
  locationDivider: { width: "1px", height: "45px", backgroundColor: "rgba(255,255,255,0.1)" },
  geoSelectorContainer: {
    display: "flex",
    gap: "10px"
  },
  selectorItem: {
    display: "flex",
    flexDirection: "column",
    gap: "2px"
  },
  selectorLabel: {
    fontSize: "10px",
    color: "#64748b",
    fontWeight: "700",
    textTransform: "uppercase"
  },
  locationSelect: {
    background: "rgba(15, 23, 42, 0.6)",
    color: "#34d399",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    padding: "4px 8px",
    fontSize: "12px",
    fontWeight: "600",
    outline: "none",
    cursor: "pointer",
  },
  selectOption: {
    background: "#0f172a",
    color: "#f8fafc"
  },
  prayerRow: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "25px",
    marginBottom: "30px",
  },
  countdownCard: {
    background: "linear-gradient(135deg, #1e1b4b 0%, #311042 100%)",
    border: "1px solid rgba(168, 85, 247, 0.2)",
    borderRadius: "24px",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    textAlign: "center"
  },
  prayerBadge: {
    background: "rgba(168, 85, 247, 0.2)",
    color: "#c084fc",
    padding: "4px 12px",
    borderRadius: "50px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: "14px"
  },
  prayerActiveName: { margin: "0 0 12px 0", fontSize: "24px", fontWeight: "700", color: "#f8fafc" },
  /* Upgraded Clean Segmented Space Layout Elements */
  countdownTimerContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    background: "rgba(15, 23, 42, 0.4)",
    padding: "8px 20px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.02)"
  },
  timeDigit: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#38bdf8",
    textShadow: "0 0 15px rgba(56, 189, 248, 0.3)",
    fontFamily: "monospace"
  },
  timeSpacer: {
    fontSize: "26px",
    fontWeight: "700",
    color: "rgba(148, 163, 184, 0.6)",
    fontFamily: "monospace",
    paddingBottom: "4px"
  },
  prayerTimesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  },
  timeBox: {
    background: "rgba(30, 41, 59, 0.3)",
    border: "1px solid rgba(255, 255, 255, 0.03)",
    borderRadius: "16px",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  timeLabel: { fontSize: "13px", color: "#94a3b8", fontWeight: "500", marginBottom: "4px" },
  timeValue: { fontSize: "16px", color: "#f1f5f9", fontWeight: "700" },
  welcome: {
    padding: "30px",
    borderRadius: "24px",
    marginBottom: "30px",
    background: "linear-gradient(135deg, #047857 0%, #065f46 100%)",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(4,120,87,0.2)",
  },
  welcomeTitle: { margin: 0, fontSize: "26px", fontWeight: "700" },
  welcomeText: { marginTop: "10px", fontSize: "15px", color: "#a7f3d0", lineHeight: "1.6", maxWidth: "700px" },
  welcomePattern: {
    position: "absolute",
    top: "-20px",
    right: "-20px",
    width: "150px",
    height: "150px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "50%",
    filter: "blur(20px)",
  },
  summaryRow: {
    display: "flex",
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "20px",
    padding: "20px 30px",
    marginBottom: "35px",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: 1 },
  summaryLabel: { fontSize: "13px", color: "#94a3b8", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.5px" },
  summaryVal: { fontSize: "22px", fontWeight: "700" },
  summaryDivider: { width: "1px", height: "40px", backgroundColor: "rgba(255,255,255,0.1)" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "25px",
    marginBottom: "40px",
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    padding: "25px",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.03)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  iconWrapper: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    marginBottom: "12px",
  },
  cardLabel: { margin: "0 0 6px 0", fontSize: "14px", fontWeight: "600", color: "#64748b" },
  blue: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#38bdf8" },
  green: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#10b981" },
  orange: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#f97316" },
  red: { margin: 0, fontSize: "28px", fontWeight: "800", color: "#f43f5e" },
  splitSection: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" },
  splitBox: {
    background: "rgba(30, 41, 59, 0.25)",
    border: "1px solid rgba(255, 255, 255, 0.03)",
    borderRadius: "24px",
    padding: "30px",
  },
  sectionTitle: { margin: "0 0 20px 0", fontSize: "18px", fontWeight: "700" },
  listContainer: { display: "flex", flexDirection: "column", gap: "15px" },
  emptyCard: { padding: "30px", textAlign: "center", color: "#64748b", background: "rgba(15,23,42,0.2)", borderRadius: "16px", border: "1px dashed rgba(255,255,255,0.05)" },
  listCard: {
    background: "rgba(15, 23, 42, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.02)",
    padding: "16px",
    borderRadius: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "15px",
  },
  listCardContent: { flex: 1 },
  listCardTitle: { margin: "0 0 4px 0", fontSize: "15px", fontWeight: "600", color: "#ffffff" },
  listCardDesc: { margin: 0, fontSize: "13px", color: "#64748b", lineHeight: "1.5" },
  listCardDate: { fontSize: "11px", color: "#475569", whiteSpace: "nowrap" },
  robustAnalyticsContainer: { display: "flex", flexDirection: "column" },
  chartHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "25px" },
  chartRatioText: { fontSize: "16px", fontWeight: "700", color: "#f8fafc" },
  ratioSub: { fontSize: "12px", color: "#64748b", marginTop: "2px" },
  badgePremium: { padding: "6px 14px", borderRadius: "50px", fontSize: "11px", fontWeight: "700", border: "1px solid" },
  chartVisualSection: { marginBottom: "25px" },
  progressLabelRow: { display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "600", marginBottom: "8px" },
  premiumTrack: { height: "8px", backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "50px", display: "flex", overflow: "hidden", gap: "2px" },
  premiumFill: { height: "100%", borderRadius: "50px", transition: "width 0.5s ease" },
  robustGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "25px" },
  robustCardItem: { background: "rgba(15, 23, 42, 0.3)", padding: "16px", borderRadius: "12px" },
  robustCardLabel: { fontSize: "11px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" },
  robustCardVal: { fontSize: "20px", fontWeight: "700", marginTop: "4px" },
  currency: { fontSize: "14px", fontWeight: "500" },
  robustCardSub: { fontSize: "11px", color: "#475569", marginTop: "4px" },
  futuristicFooterBox: { background: "linear-gradient(90deg, #1e293b 0%, #0f172a 100%)", padding: "16px 20px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.02)", marginTop: "auto" },
  footerFlex: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  footerLabel: { fontSize: "13px", fontWeight: "600", color: "#94a3b8" },
  footerSubText: { fontSize: "11px", color: "#64748b", marginTop: "2px" },
  footerStatBlock: { textAlign: "right" },
  footerMainValue: { fontSize: "18px", fontWeight: "700" },
  percentageIndicator: { fontSize: "10px", color: "#34d399", fontWeight: "600", marginTop: "2px" }
};