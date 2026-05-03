import { useEffect, useState, useRef } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

// 🎨 THEME
const T = {
  bg: "radial-gradient(circle at top, #0f172a, #020617)",
  card: "rgba(255,255,255,0.05)",
  border: "rgba(255,255,255,0.1)",
  text: "#fff",
  muted: "#94a3b8",
  green: "#22c55e",
  orange: "#f59e0b",
  red: "#ef4444"
};

export default function App() {
  const [view, setView] = useState("hero");
  const [tab, setTab] = useState("machines");

  const [machines, setMachines] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const [simRunning, setSimRunning] = useState(false);
  const lastAlertRef = useRef(false);

  // ================= SEND DATA =================
  useEffect(() => {
    if (!simRunning) return;

    const interval = setInterval(() => {
      const names = ["CNC", "Lathe", "Drill", "Milling"];

      const newData = {
        name: names[Math.floor(Math.random() * names.length)],
        temperature: Math.floor(Math.random() * 100),
        vibration: parseFloat((Math.random() * 5).toFixed(2))
      };

      fetch("http://localhost:5000/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData)
      });

    }, 3000);

    return () => clearInterval(interval);
  }, [simRunning]);

  // ================= FETCH =================
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:5000/machines");
      const data = await res.json();
      setMachines(data);

      const latest = data[0];
      const critical = latest?.status === "CRITICAL";

      if (critical && !lastAlertRef.current) {
        setAlerts(prev => [{
          id: Date.now(),
          message: `${latest.name} entered CRITICAL state`,
          time: latest.time
        }, ...prev]);

        lastAlertRef.current = true;
      }

      if (!critical) lastAlertRef.current = false;
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // ================= HELPERS =================
  const getColor = (s) =>
    s === "CRITICAL" ? T.red :
    s === "WARNING" ? T.orange :
    T.green;

  const chartData = machines.slice(0, 10).reverse();

  // ================= HERO =================
  if (view === "hero") {
    return (
      <div style={{
        background: T.bg,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white"
      }}>
        <h1 style={{
          fontSize: "70px",
          letterSpacing: "3px",
          background: "linear-gradient(90deg,#22c55e,#38bdf8)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          SENTINEL
        </h1>

        <p style={{ color: T.muted }}>
          Predict Failures Before They Exist
        </p>

        <button
          onClick={() => {
            setView("dashboard");
            setSimRunning(true);
          }}
          style={{
            marginTop: "20px",
            padding: "12px 30px",
            borderRadius: "30px",
            border: "none",
            background: "linear-gradient(90deg,#22c55e,#4ade80)",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Enter Dashboard
        </button>
      </div>
    );
  }

  // ================= DASHBOARD =================
  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text }}>

      {/* NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 40px",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${T.border}`
      }}>
        <h2 style={{ letterSpacing: "2px" }}>SENTINEL</h2>

        <button onClick={() => setSimRunning(!simRunning)} style={{
          padding: "8px 20px",
          borderRadius: "20px",
          border: "none",
          background: simRunning ? T.red : T.green,
          color: "black",
          fontWeight: "bold"
        }}>
          {simRunning ? "Pause" : "Start"}
        </button>
      </div>

      {/* TABS */}
      <div style={{
        display: "flex",
        gap: "20px",
        padding: "15px 40px"
      }}>
        {["machines", "charts", "alerts"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "8px 20px",
            borderRadius: "20px",
            border: "none",
            background: tab === t ? "#22c55e" : "transparent",
            color: tab === t ? "black" : "#aaa"
          }}>
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={{ padding: "30px" }}>

        {/* MACHINES */}
        {tab === "machines" && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
            gap: "20px"
          }}>
            {machines.map((m, i) => (
              <div key={i} style={{
                background: T.card,
                border: `1px solid ${getColor(m.status)}`,
                padding: "20px",
                borderRadius: "15px",
                backdropFilter: "blur(10px)",
                transition: "0.3s"
              }}>
                <h3>{m.name}</h3>
                <p>🌡 {m.temperature}°C</p>
                <p>📳 {m.vibration}</p>

                <p style={{ color: getColor(m.status), fontWeight: "bold" }}>
                  {m.status}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* CHARTS */}
        {tab === "charts" && (
          <div style={{
            background: T.card,
            padding: "20px",
            borderRadius: "15px",
            backdropFilter: "blur(10px)"
          }}>
            <h3>Temperature Trend</h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid stroke="#333" />
                <XAxis dataKey="time" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip />
                <Line type="monotone" dataKey="temperature" stroke="#22c55e" strokeWidth={3}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* ALERTS */}
        {tab === "alerts" && (
          <div>
            {alerts.length === 0 && <p>No alerts</p>}

            {alerts.map(a => (
              <div key={a.id} style={{
                background: T.card,
                padding: "20px",
                marginBottom: "15px",
                borderLeft: `4px solid ${T.red}`,
                borderRadius: "10px"
              }}>
                <p>{a.message}</p>
                <small>{a.time}</small>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}