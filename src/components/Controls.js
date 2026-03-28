import React from "react";

const Controls = ({
  speedA,
  setSpeedA,
  speedB,
  setSpeedB,
  isRunning,
  setIsRunning,
}) => {
  // ✅ reusable button style
  const buttonStyle = {
    marginTop: "10px",
    padding: "12px 25px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(45deg, #00c3ff, #007adf)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🎛 Control Panel</h2>

      {/* SPEED A */}
      <div>
        <label>Train A Speed: {speedA}</label>
        <input
          type="range"
          min="10"
          max="150"
          value={speedA}
          onChange={(e) => setSpeedA(Number(e.target.value))}
        />
      </div>

      {/* SPEED B */}
      <div>
        <label>Train B Speed: {speedB}</label>
        <input
          type="range"
          min="10"
          max="150"
          value={speedB}
          onChange={(e) => setSpeedB(Number(e.target.value))}
        />
      </div>

      {/* ▶ PLAY / PAUSE */}
      <button
        style={buttonStyle}
        onClick={() => setIsRunning(!isRunning)}
        onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
      >
        {isRunning ? "⏸ Pause" : "▶ Play"}
      </button>

      {/* 🔄 RESET */}
      <button
        style={{ ...buttonStyle, background: "#ffcc00", marginLeft: "10px" }}
        onClick={() => {
          setSpeedA(60);
          setSpeedB(80);
        }}
        onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
      >
        🔄 Reset
      </button>

      {/* 💡 INFO */}
      <p style={{ color: "#aaa", marginTop: "10px" }}>
        👉 Try changing speeds to see real-time collision impact
      </p>
    </div>
  );
};

export default Controls;