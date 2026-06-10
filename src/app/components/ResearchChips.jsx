"use client";

import React, { useState } from "react";

export default function ResearchChips() {
 const [activeChip, setActiveChip] = useState("ALPHA_CALLS");

  const chipsData = {
  NFT_RESEARCH: {
    title: "NFT_RESEARCH",
    color: "border-electric-cyan text-electric-cyan hover:bg-electric-cyan",
    bgActive:
      "bg-electric-cyan text-background-obsidian border-electric-cyan shadow-[0_0_15px_rgba(0,245,255,0.4)]",
    description:
      "Conducted in-depth NFT market research across multiple ecosystems. Analyzed mint trends, holder activity, utility models, and community growth strategies to identify high-potential projects.",
    projects: [
      "NFT_MARKET_ANALYSIS",
      "MINT_RESEARCH",
      "COMMUNITY_GROWTH_STUDY",
    ],
  },

  ALPHA_CALLS: {
    title: "ALPHA_CALLS",
    color: "border-cyber-pink text-cyber-pink hover:bg-cyber-pink",
    bgActive:
      "bg-cyber-pink text-background-obsidian border-cyber-pink shadow-[0_0_15px_rgba(255,0,128,0.4)]",
    description:
      "Successfully identified and shared multiple high-performing NFT and Web3 opportunities. Focused on early discovery, risk assessment, and community-driven alpha research.",
    projects: [
      "EARLY_STAGE_ALPHA",
      "NFT_GEM_DISCOVERY",
      "MARKET_SENTIMENT_TRACKING",
    ],
  },

  COLLAB_MANAGEMENT: {
    title: "COLLAB_MANAGEMENT",
    color: "border-plasma-purple text-plasma-purple hover:bg-plasma-purple",
    bgActive:
      "bg-plasma-purple text-background-obsidian border-plasma-purple shadow-[0_0_15px_rgba(191,0,255,0.4)]",
    description:
      "Managed partnerships and collaboration campaigns between Web3 communities. Coordinated announcements, events, giveaways, and cross-community engagement initiatives.",
    projects: [
      "PARTNERSHIP_OUTREACH",
      "COMMUNITY_COLLABS",
      "ENGAGEMENT_CAMPAIGNS",
    ],
  },

  COMMUNITY_GROWTH: {
    title: "COMMUNITY_GROWTH",
    color: "border-pixel-silver text-pixel-silver hover:bg-pixel-silver",
    bgActive:
      "bg-pixel-silver text-background-obsidian border-pixel-silver shadow-[0_0_15px_rgba(192,192,192,0.4)]",
    description:
      "Supported and moderated Web3 communities, maintained engagement, resolved user issues, and helped create a welcoming environment for members.",
    projects: [
      "DISCORD_MODERATION",
      "MEMBER_SUPPORT",
      "EVENT_MANAGEMENT",
    ],
  },

  WEB3_NETWORKING: {
    title: "WEB3_NETWORKING",
    color:
      "border-on-secondary-fixed-variant text-on-secondary-fixed-variant hover:bg-on-secondary-fixed-variant",
    bgActive:
      "bg-on-secondary-fixed-variant text-background-obsidian border-on-secondary-fixed-variant shadow-[0_0_15px_rgba(117,0,158,0.4)]",
    description:
      "Built valuable connections across Web3 ecosystems through partnerships, community collaborations, and relationship-driven growth strategies.",
    projects: [
      "PARTNER_RELATIONS",
      "NETWORK_EXPANSION",
      "WEB3_COMMUNITIES",
    ],
  },
};

  const handleChipClick = (key) => {
    setActiveChip(key);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(800, 0.05, "sine");
    }
  };

  return (
    <section className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center" id="research">
    <h2 className="font-headline-md text-headline-md text-plasma-purple mb-12 uppercase tracking-tighter">
  WEB3_EXPERTISE
</h2>
      
      {/* Chips list */}
      <div className="flex flex-wrap justify-center gap-6 mb-12 reveal active">
        {Object.keys(chipsData).map((key) => {
          const chip = chipsData[key];
          const isActive = activeChip === key;
          return (
            <button
              key={key}
              onClick={() => handleChipClick(key)}
              className={`px-6 py-3 border-2 font-label-caps text-label-caps bg-surface-navy/50 cursor-pointer transition-all duration-300 rounded-md ${
                isActive ? chip.bgActive : chip.color
              }`}
            >
              {chip.title}
            </button>
          );
        })}
      </div>

      {/* Selected chip details display */}
      {activeChip && (
        <div className="reveal active border-2 border-pixel-silver bg-surface-navy p-8 max-w-3xl mx-auto shadow-[inset_0_0_20px_rgba(0,245,255,0.05)] rounded-lg text-left">
          <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-4">
            <span className="text-electric-cyan font-headline-sm text-[12px] uppercase">
              MODULE_DATA: {chipsData[activeChip].title}
            </span>
            <span className="text-[10px] text-on-surface-variant font-mono">STATUS: ACTIVE</span>
          </div>

          <p className="font-body-lg text-body-lg text-pixel-silver mb-6 leading-relaxed">
            {chipsData[activeChip].description}
          </p>

          <div className="border-t border-dashed border-outline-variant pt-4">
            <span className="text-cyber-pink font-label-caps text-[11px] uppercase block mb-2 font-semibold">
              RUNNING_PROJECTS:
            </span>
            <div className="flex flex-wrap gap-3">
              {chipsData[activeChip].projects.map((project, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 border border-outline-variant bg-surface-container-lowest text-pixel-silver text-[11px] font-mono"
                >
                  {project}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
