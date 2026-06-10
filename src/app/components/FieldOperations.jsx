"use client";

import React, { useState, useEffect } from "react";

export default function FieldOperations() {
  const [activeTab, setActiveTab] = useState("ALL_OPS");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Trigger fade-in / slide-up animation when active tab changes
  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleTabClick = (tabKey) => {
    setActiveTab(tabKey);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(850, 0.05, "sine");
    }
  };

  const tabs = [
    { key: "ALL_OPS", label: "ALL_OPS", activeBorderColor: "border-[#00f5ff] text-[#00f5ff] shadow-[0_0_10px_rgba(0,245,255,0.5)] bg-[#00f5ff]/10", inactiveColor: "border-outline-variant text-pixel-silver hover:border-[#00f5ff] hover:shadow-[0_0_8px_rgba(0,245,255,0.3)]" },
    { key: "COLLAB_CALLS", label: "COLLAB_CALLS", activeBorderColor: "border-[#ff0080] text-[#ff0080] shadow-[0_0_10px_rgba(255,0,128,0.5)] bg-[#ff0080]/10", inactiveColor: "border-outline-variant text-pixel-silver hover:border-[#ff0080] hover:shadow-[0_0_8px_rgba(255,0,128,0.3)]" },
    { key: "ALPHA_DROPS", label: "ALPHA_DROPS", activeBorderColor: "border-[#bf00ff] text-[#bf00ff] shadow-[0_0_10px_rgba(191,0,255,0.5)] bg-[#bf00ff]/10", inactiveColor: "border-outline-variant text-pixel-silver hover:border-[#bf00ff] hover:shadow-[0_0_8px_rgba(191,0,255,0.3)]" },
    { key: "DAO_MANAGEMENT", label: "DAO_MANAGEMENT", activeBorderColor: "border-[#e3e2e2] text-[#e3e2e2] shadow-[0_0_10px_rgba(227,226,226,0.5)] bg-[#e3e2e2]/10", inactiveColor: "border-outline-variant text-pixel-silver hover:border-[#e3e2e2] hover:shadow-[0_0_8px_rgba(227,226,226,0.3)]" },
    { key: "COMMUNITY_OPS", label: "COMMUNITY_OPS", activeBorderColor: "border-[#ecb1ff] text-[#ecb1ff] shadow-[0_0_10px_rgba(236,177,255,0.5)] bg-[#ecb1ff]/10", inactiveColor: "border-outline-variant text-pixel-silver hover:border-[#ecb1ff] hover:shadow-[0_0_8px_rgba(236,177,255,0.3)]" }
  ];

  const modulesData = {
    COLLAB_CALLS: {
      name: "COLLAB_MANAGER",
      status: "ACTIVE",
      body: "Open to strategic collaborations with DAOs, Web3 projects, researchers, and builders. I operate as an alpha collab manager — filtering signal from noise and connecting aligned teams.",
      projects: ["CHESS_DAO_COLLAB", "ICONZ_DAO_OPS", "WEB3_RESEARCH_LINK"]
    },
    ALPHA_DROPS: {
      name: "ALPHA_CURATOR",
      status: "ACTIVE",
      body: "Curating and distributing high-signal alpha across Web3, DeFi, NFT, and Gaming sectors. Reaching 1.5M+ monthly impressions on X.",
      projects: ["ALPHA_THREAD_SERIES", "MARKET_SIGNAL_FEED"]
    },
    DAO_MANAGEMENT: {
      name: "DAO_CO_FOUNDER",
      status: "ACTIVE",
      body: "Co-founding and managing decentralized autonomous organizations. Specializing in community structure, governance design, and on-chain coordination.",
      projects: ["CHESS_DAO", "ICONZ_DAO"]
    },
    COMMUNITY_OPS: {
      name: "COMMUNITY_ARCHITECT",
      status: "ACTIVE",
      body: "Building and moderating high-engagement communities. Designing onboarding flows, engagement loops, and contributor incentive systems for Web3 communities.",
      projects: ["RAREBLOOM_DAO_COMMUNITY", "KOL_NETWORK_OPS"]
    }
  };

  return (
    <section className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center" id="operations">
      {/* Centered glitched neon title */}
      <div className="reveal active mb-12">
        <h2 className="font-headline-lg text-[#bf00ff] text-headline-md md:text-headline-lg tracking-widest uppercase drop-shadow-[0_0_10px_rgba(191,0,255,0.75)]">
          FIELD_OPERATIONS
        </h2>
      </div>

      {/* Horizontal scrollable tab buttons */}
      <div className="reveal active flex overflow-x-auto gap-4 pb-4 mb-12 scrollbar-none custom-scrollbar select-none justify-start md:justify-center">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab.key)}
              className={`px-6 py-3 border-2 font-mono text-[13px] tracking-wider uppercase bg-[#0a0a0f] cursor-pointer transition-all duration-300 whitespace-nowrap rounded-[2px] ${
                isActive ? tab.activeBorderColor : tab.inactiveColor
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Module Card container with transition */}
      <div 
        className={`max-w-4xl mx-auto transition-all duration-300 transform ${
          isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
      >
        {activeTab === "ALL_OPS" ? (
          // Grid layout displaying compact versions
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {Object.keys(modulesData).map((key) => {
              const data = modulesData[key];
              return (
                <div 
                  key={key}
                  className="bg-[#0d0d18] border border-dashed border-[#333355] p-6 shadow-[inset_0_0_15px_rgba(0,245,255,0.02)] flex flex-col justify-between min-h-[160px] rounded-[2px] hover:border-[#00f5ff] hover:shadow-[0_0_10px_rgba(0,245,255,0.15)] transition-all duration-300"
                >
                  <div className="flex justify-between items-center border-b border-[#333355]/40 pb-2 mb-3">
                    <span className="text-[#00f5ff] font-mono text-[13px] font-bold">
                      {data.name}
                    </span>
                    <span className="text-white font-mono text-[10px] bg-[#1a1c1c] px-2 py-0.5 border border-[#333355]/50">
                      STATUS: {data.status}
                    </span>
                  </div>
                  
                  <p className="font-mono text-[12px] text-[#b9caca] leading-relaxed mb-4">
                    {data.body.length > 110 ? `${data.body.slice(0, 110)}...` : data.body}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-[#333355]/30">
                    {data.projects.slice(0, 2).map((proj, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono border border-[#3a494a] px-2 py-0.5 bg-[#0a0a0f] text-pixel-silver hover:border-[#00f5ff] hover:text-[#00f5ff] hover:shadow-[0_0_5px_rgba(0,245,255,0.4)] transition-all cursor-default"
                      >
                        {proj}
                      </span>
                    ))}
                    {data.projects.length > 2 && (
                      <span className="text-[9px] font-mono text-on-surface-variant px-1.5 self-center">
                        +{data.projects.length - 2} MORE
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Full detailed view of the active tab card
          <div className="bg-[#0d0d18] border border-dashed border-[#333355] p-8 text-left shadow-[inset_0_0_20px_rgba(0,245,255,0.03)] rounded-[2px]">
            {/* Header top row */}
            <div className="flex justify-between items-center border-b border-dashed border-[#333355] pb-4 mb-6">
              <span className="text-[#00f5ff] font-mono text-[16px] font-bold tracking-wide">
                MODULE_DATA: {modulesData[activeTab].name}
              </span>
              <span className="text-[#00f5ff] font-mono text-[12px] uppercase tracking-wider">
                STATUS: {modulesData[activeTab].status}
              </span>
            </div>

            {/* Body copy */}
            <p className="font-mono text-[14px] text-pixel-silver leading-[1.8] mb-8 select-text">
              {modulesData[activeTab].body}
            </p>

            {/* Divider dashed */}
            <div className="border-t border-dashed border-[#333355] my-6"></div>

            {/* Projects list */}
            <div>
              <span className="text-[#ff0080] font-mono text-[11px] uppercase tracking-wider font-semibold block mb-4">
                RUNNING_PROJECTS:
              </span>
              <div className="flex flex-wrap gap-3">
                {modulesData[activeTab].projects.map((project, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 border border-[#3a494a] bg-[#0a0a0f] text-pixel-silver text-[12px] font-mono select-none cursor-default hover:border-[#00f5ff] hover:text-[#00f5ff] hover:shadow-[0_0_10px_rgba(0,245,255,0.5)] transition-all duration-200"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
