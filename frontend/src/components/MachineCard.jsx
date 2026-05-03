export default function MachineCard({ m }) {

  const getColor = () => {
    if (m.status === "CRITICAL") return "#ff4d4d";
    if (m.status === "WARNING") return "#ffaa00";
    return "#00ff9f";
  };

  return (
    <div style={{
      padding: "20px",
      borderRadius: "15px",
      background: "rgba(255,255,255,0.04)",
      border: `1px solid ${getColor()}`,
      backdropFilter: "blur(10px)",
      transition: "0.3s"
    }}>
      <h3>{m.name}</h3>
      <p>🌡 {m.temperature}°C</p>
      <p>📳 {m.vibration}</p>

      <p style={{ color: getColor(), fontWeight: "bold" }}>
        {m.status}
      </p>
    </div>
  );
}