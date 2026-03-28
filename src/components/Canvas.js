import React, { useEffect, useRef } from "react";
import p5 from "p5";

const Canvas = ({ speedA, speedB, distance, isRunning }) => {
  const sketchRef = useRef();

  useEffect(() => {
    const sketch = (p) => {
      let trainA = { x: 50 };
      let trainB = { x: distance };
      let collided = false;

      p.setup = () => {
        p.createCanvas(900, 250);
      };

      p.draw = () => {
        p.background(20);

        // Track
        p.stroke(200);
        p.line(50, 150, 850, 150);

        // Movement
        if (isRunning && !collided) {
          trainA.x += speedA * 0.05;
          trainB.x -= speedB * 0.05;
        }

        // Train A
        p.fill("#00c3ff");
        p.rect(trainA.x, 120, 60, 40, 8);
        p.fill(255);
        p.text("Train A", trainA.x, 100);

        // Train B
        p.fill("#ff4d4d");
        p.rect(trainB.x, 120, 60, 40, 8);
        p.fill(255);
        p.text("Train B", trainB.x, 100);

        // Distance
        let currentDist = Math.abs(trainB.x - trainA.x);
        p.fill("yellow");
        p.text(`Distance: ${Math.floor(currentDist)}`, 400, 80);

        // 💥 COLLISION LOGIC (FIXED)
        if (trainA.x >= trainB.x && !collided) {
          collided = true;

          // Collision marker
          p.fill("yellow");
          p.ellipse(trainA.x, 140, 20, 20);
        }

        // Collision text
        if (collided) {
          p.fill("lime");
          p.textSize(24);
          p.text("💥 Collision!", 350, 50);
        }
      };
    };

    const myP5 = new p5(sketch, sketchRef.current);
    return () => myP5.remove();
  }, [speedA, speedB, isRunning, distance]);

  return <div ref={sketchRef}></div>;
};

export default Canvas;