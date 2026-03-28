import React, { useState } from "react";
import Canvas from "./components/Canvas";
import Controls from "./components/Controls";
import Graph from "./components/Graph";
import Card from "./components/Card"; // ✅ correct place

function App() {
  const [speedA, setSpeedA] = useState(60);
  const [speedB, setSpeedB] = useState(80);
  const [isRunning, setIsRunning] = useState(true);

  const distance = 700;
  const time = distance / (speedA + speedB);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
        padding: "20px",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
      }}
    >
      {/* 🔥 HEADER */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
        🚆 Interactive Math Visualizer
      </h1>

      <p style={{ color: "#ccc" }}>
        Visualize, interact, and understand math like never before
      </p>

      {/* 🧠 INPUT */}
      <Card>
        <textarea
          placeholder="Example: Train A 60 km/h, Train B 80 km/h"
          style={{
            width: "90%",
            height: "80px",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
          }}
          onChange={(e) => {
            const text = e.target.value.toLowerCase();

            const a = text.match(/a.*?(\\d+)/)?.[1];
            const b = text.match(/b.*?(\\d+)/)?.[1];

            if (a) setSpeedA(Number(a));
            if (b) setSpeedB(Number(b));
          }}
        />
      </Card>

      {/* 🎬 ANIMATION */}
      <Card>
        <Canvas
          speedA={speedA}
          speedB={speedB}
          distance={distance}
          isRunning={isRunning}
        />
      </Card>

      {/* 📊 GRAPH */}
      <Card>
        <Graph speedA={speedA} speedB={speedB} distance={distance} />
      </Card>

      {/* 🎮 CONTROLS */}
      <Card>
        <Controls
          speedA={speedA}
          setSpeedA={setSpeedA}
          speedB={speedB}
          setSpeedB={setSpeedB}
          isRunning={isRunning}
          setIsRunning={setIsRunning}
        />
      </Card>

      {/* ⏱ RESULT */}
      <h2 style={{ marginTop: "20px", color: "#00ffcc" }}>
        ⏱ Time: {time.toFixed(2)} hours
      </h2>

      {/* 💡 WHAT IF */}
      <p style={{ color: "#aaa" }}>
        👉 Try changing speeds and watch real-time effect
      </p>

      {/* 📘 SOLUTION */}
      <Card>
        <h3>📘 Step-by-Step Solution</h3>
        <p>Distance = {distance}</p>
        <p>
          Relative Speed = {speedA} + {speedB} = {speedA + speedB}
        </p>
        <p>Formula: t = d / (v₁ + v₂)</p>
        <p>
          <b>Time = {time.toFixed(2)} hours</b>
        </p>
      </Card>
    </div>
  );
}

export default App;