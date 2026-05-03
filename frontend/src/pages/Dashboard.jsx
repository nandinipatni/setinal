import MachineCard from "../components/MachineCard";
import StatCard from "../components/StatCard";
import Navbar from "../components/Navbar";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

export default function Dashboard({ machines, simRunning, toggle }) {

  const avgTemp =
    machines.length > 0
      ? Math.round(
          machines.reduce((sum, m) => sum + m.temperature, 0) /
            machines.length
        )
      : 0;

  const criticalCount = machines.filter(m => m.status === "CRITICAL").length;

  const chartData = machines.slice(0, 10).reverse();

  return (
    <div style={{ color: "white" }}>

      <Navbar simRunning={simRunning} toggle={toggle} />

      <div style={{ padding: "30px" }}>

        {/* STATS */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          <StatCard title="Records" value={machines.length} color="#00ff9f" />
          <StatCard title="Avg Temp" value={avgTemp} color="#ffaa00" />
          <StatCard title="Critical" value={criticalCount} color="#ff4d4d" />
        </div>

        {/* CHART */}
        <div style={{
          padding: "20px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.03)",
          marginBottom: "30px"
        }}>
          <h3>Temperature Trend</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="time" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line type="monotone" dataKey="temperature" stroke="#00ff9f" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* MACHINES */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px"
        }}>
          {machines.map((m, i) => (
            <MachineCard key={i} m={m} />
          ))}
        </div>

      </div>
    </div>
  );
}