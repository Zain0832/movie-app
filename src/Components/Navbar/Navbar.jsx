

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#111",
      color: "#fff",
      padding: "10px 20px",
    }}>
      <h2>🎬 Movie App</h2>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button style={{ background: "none", border: "none", color: "#fff" }}>Home</button>
        <button style={{ background: "none", border: "none", color: "#fff" }}>Details</button>
      </div>
    </nav>
  );
}
