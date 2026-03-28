import React from "react";

const Controls = ({
  speedA,
  setSpeedA,
  speedB,
  setSpeedB,
  isRunning,
  setIsRunning,
}) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🎛 Control Panel</h2>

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
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#00c3ff",
          cursor: "pointer",
        }}
        onClick={() => setIsRunning(!isRunning)}
      >
        {isRunning ? "⏸ Pause" : "▶ Play"}
      </button>

      {/* 🔄 RESET BUTTON */}
      <button
        style={{
          marginLeft: "10px",
          marginTop: "10px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#ffcc00",
          cursor: "pointer",
        }}
        onClick={() => {
          setSpeedA(60);
          setSpeedB(80);
        }}
      >
        🔄 Reset
      </button>

      {/* 💡 WHAT IF TEXT */}
      <p style={{ color: "#aaa", marginTop: "10px" }}>
        👉 Try changing speeds to see how collision time changes in real-time
      </p>
    </div>
  );
};

export default Controls;