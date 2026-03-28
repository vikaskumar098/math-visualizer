import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

const Graph = ({ speedA, speedB, distance }) => {
  const relativeSpeed = speedA + speedB;

  // ✅ Safety check
  if (relativeSpeed === 0) {
    return <p style={{ color: "red" }}>⚠️ Speeds cannot both be zero</p>;
  }

  const time = distance / relativeSpeed;

  const labels = [];
  const dataPoints = [];

  for (let t = 0; t <= time; t += time / 10) {
    labels.push(t.toFixed(1));
    dataPoints.push(Math.max(0, distance - relativeSpeed * t)); // ✅ no negative
  }

  const data = {
    labels,
    datasets: [
      {
        label: "📉 Distance vs Time",
        data: dataPoints,
        borderColor: "#00c3ff", // ✅ premium look
        tension: 0.4, // smooth curve
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Time",
          color: "white",
        },
        ticks: {
          color: "white",
        },
      },
      y: {
        title: {
          display: true,
          text: "Distance",
          color: "white",
        },
        ticks: {
          color: "white",
        },
      },
    },
  };

  return (
    <div style={{ background: "#1e1e1e", padding: "10px", borderRadius: "10px" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default Graph;