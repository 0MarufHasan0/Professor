"use client";

import React, { useEffect, useRef } from "react";

export default function MatrixRain({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Set canvas sizes
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Matrix characters: Binary 1 and 0, hex codes and cyber blocks
    const chars = "0101010101ABCDEF⚡☣⚙⚛⌬";
    const charArr = chars.split("");

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize) + 1;
    const drops = Array(columns).fill(1);

    // Color choices: Electric Cyan and Plasma Purple highlights
    const colors = ["#00f5ff", "#bf00ff", "#00f5ff", "#ff0080"];

    // Render loop
    let lastTime = 0;
    const fps = 24; // Throttled FPS for low CPU overhead
    const interval = 1000 / fps;

    const draw = (timestamp) => {
      animationFrameId = requestAnimationFrame(draw);

      const delta = timestamp - lastTime;
      if (delta < interval) return;
      lastTime = timestamp - (delta % interval);

      // Semi-transparent black screen fill to leave trails
      ctx.fillStyle = "rgba(10, 10, 15, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "Share Tech Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        
        // Random gradient color
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        
        // Draw character
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        // Reset drop to top if it reaches bottom, with random delay
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Increment drop y coordinate
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.15] z-0"
    />
  );
}
