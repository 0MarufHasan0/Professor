"use client";

import React, { useState, useEffect } from "react";
import MatrixRain from "./MatrixRain";
import professor from "../assets/professor.jpg";
import Image from "next/image";

export default function Hero() {
  const [followers, setFollowers] = useState(2000);
  const [citations, setCitations] = useState(1524);
  const [activeRain, setActiveRain] = useState(true);

  // Slowly fluctuate mock followers to show system is alive
  useEffect(() => {
    const interval = setInterval(() => {
      setFollowers((prev) => prev + Math.floor(Math.random() * 5) - 2);
      setCitations((prev) => prev + (Math.random() > 0.95 ? 1 : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleRain = () => {
    setActiveRain(!activeRain);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(activeRain ? 400 : 800, 0.05, "sine");
    }
  };

  return (
    <section 
      className="min-h-screen flex flex-col justify-center items-center px-margin-mobile text-center relative overflow-hidden" 
      id="hero"
    >
      {/* Matrix rain canvas background */}
      <MatrixRain active={activeRain} />

      <div className="reveal active z-10 select-none max-w-3xl mx-auto">
        <h2 
          className="glitch font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-4" 
          data-text="PROFESSOR"
        >
          PROFESSOR
        </h2>
        <h3 className="text-electric-cyan font-headline-md text-headline-md mb-6 tracking-tighter">
          MD. MARUF HASAN
        </h3>
        <p className="font-body-lg text-body-lg text-pixel-silver uppercase tracking-widest mb-12">
          Researcher • Educator • Collab Manager • DAO Enthusiast
        </p>

        {/* Stateful Avatar Frame */}
        <div className="relative inline-block mb-12 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-electric-cyan to-plasma-purple blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-48 h-48 md:w-64 md:h-64 border-2 border-pixel-silver bg-surface-navy overflow-hidden">
            <Image
              alt="Professor Maruf Hasan Pixel Avatar" 
              className="w-full h-full object-cover filter contrast-125 brightness-90 grayscale-[0.2] hover:scale-105 transition-transform duration-500" 
              src={professor}
            />
          </div>
          
          {/* Matrix toggle visual switch */}
          <button
            onClick={toggleRain}
            className="absolute bottom-2 right-2 bg-surface-container-lowest/80 border border-outline-variant hover:border-electric-cyan px-2 py-1 text-[9px] font-label-caps text-pixel-silver cursor-pointer active:scale-95 transition-all select-none"
            title="Toggle Matrix Code Overlay"
          >
            {activeRain ? "MATRIX: ON" : "MATRIX: OFF"}
          </button>
        </div>

        {/* Dashboard stats panel */}
        <div className="flex flex-wrap justify-center gap-gutter border-2 border-pixel-silver bg-surface-container-lowest/70 p-6 shadow-[0_0_15px_rgba(191,0,255,0.15)] rounded-lg">
          <div className="flex flex-col items-center">
            <span className="text-plasma-purple font-headline-sm">
              {(followers / 1000).toFixed(1)}K+
            </span>
            <span className="text-pixel-silver font-label-caps uppercase text-[10px]">
              X_FOLLOWERS
            </span>
          </div>
          <div className="h-10 w-px bg-outline-variant"></div>
          <div className="flex flex-col items-center">
            <span className="text-electric-cyan font-headline-sm">
              {citations.toLocaleString()}
            </span>
            <span className="text-pixel-silver font-label-caps uppercase text-[10px]">
                COMMUNITYS
            </span>
          </div>
          <div className="h-10 w-px bg-outline-variant"></div>
          <div className="flex flex-col items-center">
            <span className="text-cyber-pink font-headline-sm">100+</span>
            <span className="text-pixel-silver font-label-caps uppercase text-[10px]">
              Collaborations
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
