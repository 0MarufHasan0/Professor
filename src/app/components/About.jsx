"use client";

import React, { useState, useEffect } from "react";

export default function About() {
  const [integrityScore, setIntegrityScore] = useState(99.98);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    // Simulate active system logs updating in real-time
    const interval = setInterval(() => {
      setIntegrityScore((prev) => {
        const delta = (Math.random() - 0.5) * 0.02;
        return parseFloat(Math.min(100.0, Math.max(99.9, prev + delta)).toFixed(2));
      });
      setUptime((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleWorkClick = () => {
    if (typeof window !== "undefined") {
      if (window.playConfirm) window.playConfirm();
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="about">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left Column: Identity Block Card */}
        <div className="reveal active border-2 border-pixel-silver bg-surface-navy p-8 shadow-[inset_0_0_20px_rgba(0,245,255,0.1),0_0_15px_rgba(191,0,255,0.05)] rounded-lg">
          <div className="flex items-center gap-4 mb-6">
            <span className="material-symbols-outlined text-plasma-purple animate-pulse">
              account_circle
            </span>
            <h4 className="font-headline-sm text-headline-sm uppercase text-pixel-silver">
              IDENTITY_BLOCK
            </h4>
          </div>
          
          <div className="space-y-4 font-body-md text-pixel-silver text-left">
            <p><span className="text-electric-cyan font-semibold">NAME:</span> MARUF_HASAN.EXE</p>
            <p><span className="text-electric-cyan font-semibold">ROLE:</span> Collaborator</p>
            <p><span className="text-electric-cyan font-semibold">ORIGIN:</span> Bangladeshi</p>
            <p><span className="text-electric-cyan font-semibold">MISSION:</span> BRIDGING_ACADEMIA_&_WEB3</p>
            <p><span className="text-plasma-purple font-semibold">INTEGRITY:</span> {integrityScore}% (STABLE)</p>
            <p><span className="text-cyber-pink font-semibold">SYS_UPTIME:</span> {uptime}s</p>

            <div className="mt-8 pt-8 border-t-2 border-dashed border-outline-variant flex justify-between items-center">
              <span className="text-label-caps text-cyber-pink tracking-wider font-semibold">
                VERIFIED_ORIGIN: 0x71C...93F
              </span>
              <span className="w-2 h-2 rounded-full bg-electric-cyan animate-ping"></span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative Biography */}
        <div className="reveal active text-left">
          <h2 className="font-headline-md text-headline-md text-electric-cyan mb-8 uppercase tracking-tighter">
  The_Builder
</h2>

<p className="font-body-lg text-body-lg text-pixel-silver leading-relaxed mb-8">
  Operating at the intersection of Web3 growth, community infrastructure, and digital innovation. I provide alpha research, partnership coordination, social media strategy, Discord community management, and high-performance website development. My mission is to help projects establish stronger ecosystems, attract engaged communities, and scale their presence across the decentralized web.
</p>
          <button
            onClick={handleWorkClick}
            className="border-2 border-pixel-silver px-8 py-4 bg-transparent text-electric-cyan font-headline-sm hover:bg-electric-cyan hover:text-background-obsidian hover:shadow-[0_0_20px_#00f5ff] transition-all duration-300 active:scale-95 cursor-pointer"
          >
            WORK_WITH_ME
          </button>
        </div>
      </div>
    </section>
  );
}
