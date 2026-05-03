export default function Hero({ enter }) {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "radial-gradient(circle at top, #111, #000)",
      color: "white"
    }}>
      <h1 style={{ fontSize: "70px", letterSpacing: "3px" }}>
        SENTINEL
      </h1>

      <p style={{ color: "#aaa" }}>
        Predict Failures Before They Exist
      </p>

      <button onClick={enter} style={{
        marginTop: "20px",
        padding: "12px 30px",
        borderRadius: "30px",
        border: "none",
        background: "#00ff9f",
        fontWeight: "bold"
      }}>
        Enter Dashboard
      </button>
    </div>
  );
}