import React, { useState } from "react";
import Canvas from "./components/Canvas";
import Controls from "./components/Controls";
import Graph from "./components/Graph";

function App() {
  const [speedA, setSpeedA] = useState(60);
  const [speedB, setSpeedB] = useState(80);
  const [isRunning, setIsRunning] = useState(true);

  const distance = 700;
  const time = distance / (speedA + speedB);

  return (
    <div
      style={{
        textAlign: "center",
        background: "#121212",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>🚆 Interactive Math Visualizer</h1>

      {/* 🧠 INPUT BOX */}
      <textarea
        placeholder="Example: Train A 60 km/h, Train B 80 km/h, distance 700 km"
        style={{
          width: "80%",
          height: "80px",
          margin: "20px",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
        }}
        onChange={(e) => {
          const text = e.target.value.toLowerCase();

          if (text.includes("train")) {
            const a = text.match(/a.*?(\\d+)/)?.[1];
            const b = text.match(/b.*?(\\d+)/)?.[1];

            if (a) setSpeedA(Number(a));
            if (b) setSpeedB(Number(b));
          }
        }}
      />

      {/* 🎬 ANIMATION */}
      <Canvas
        speedA={speedA}
        speedB={speedB}
        distance={distance}
        isRunning={isRunning}
      />

      {/* 📊 GRAPH (NEW) */}
      <div style={{ width: "70%", margin: "auto", marginTop: "20px" }}>
        <Graph speedA={speedA} speedB={speedB} distance={distance} />
      </div>

      {/* 🎮 CONTROLS */}
      <Controls
        speedA={speedA}
        setSpeedA={setSpeedA}
        speedB={speedB}
        setSpeedB={setSpeedB}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
      />

      {/* ⏱ RESULT */}
      <h2 style={{ marginTop: "20px", color: "#00ffcc" }}>
        ⏱ Time to Collision: {time.toFixed(2)} hours
      </h2>

      {/* WHAT IF MODE */}
      <p style={{ color: "#aaa" }}>
        👉 Try changing speeds to see real-time effect
      </p>

      {/* 📘 SOLUTION */}
      <div
        style={{
          marginTop: "20px",
          background: "#1e1e1e",
          padding: "15px",
          borderRadius: "10px",
          width: "60%",
          marginInline: "auto",
          boxShadow: "0 0 20px rgba(0,255,255,0.2)", // ✅ FIXED
        }}
      >
        <h3>📘 Step-by-Step Solution</h3>
        <p>Distance = {distance}</p>
        <p>
          Relative Speed = {speedA} + {speedB} = {speedA + speedB}
        </p>
        <p>Formula: t = d / (v₁ + v₂)</p>
        <p>
          <b>Time = {time.toFixed(2)} hours</b>
        </p>
      </div>
    </div>
  );
}

export default App;