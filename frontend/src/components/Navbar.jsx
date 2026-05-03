export default function Navbar({ simRunning, toggle }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px 40px",
      backdropFilter: "blur(10px)",
      background: "rgba(255,255,255,0.03)",
      borderBottom: "1px solid rgba(255,255,255,0.1)"
    }}>
      <h2 style={{ letterSpacing: "2px" }}>SENTINEL</h2>

      <button onClick={toggle} style={{
        padding: "8px 20px",
        borderRadius: "20px",
        border: "none",
        background: simRunning ? "#ff4d4d" : "#00ff9f",
        color: "black",
        fontWeight: "bold"
      }}>
        {simRunning ? "Pause" : "Start"}
      </button>
    </div>
  );
}