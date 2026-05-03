export default function StatCard({ title, value, color }) {
  return (
    <div style={{
      flex: 1,
      padding: "20px",
      borderRadius: "15px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.1)",
      backdropFilter: "blur(8px)"
    }}>
      <h3 style={{ color }}>{value}</h3>
      <p style={{ color: "#aaa" }}>{title}</p>
    </div>
  );
}