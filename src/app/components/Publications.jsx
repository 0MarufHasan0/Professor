"use client";

import React, { useState } from "react";

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [downloadCounts, setDownloadCounts] = useState({ 1: 342, 2: 129, 3: 408 });

 const publications = [
  {
    id: 1,
    tag: "NFT_RESEARCH // 2024",
    source: "NFT_RESEARCH",
    title: "High-Potential NFT Project Analysis",
    description:
      "Researched multiple NFT ecosystems, analyzed mint trends, holder behavior, and community strength to identify promising opportunities.",
    link: "#",
    borderHover:
      "hover:border-electric-cyan hover:shadow-[0_0_15px_rgba(0,245,255,0.3)]",
    textColor: "text-electric-cyan",
  },

  {
    id: 2,
    tag: "ALPHA_CALLS // SUCCESS",
    source: "ALPHA_CALLS",
    title: "Early Alpha Discovery & Research",
    description:
      "Provided alpha research on several Web3 and NFT projects, helping community members discover opportunities before broader market attention.",
    link: "#",
    borderHover:
      "hover:border-plasma-purple hover:shadow-[0_0_15px_rgba(191,0,255,0.3)]",
    textColor: "text-plasma-purple",
  },

  {
    id: 3,
    tag: "COLLAB_MANAGER // WEB3",
    source: "COLLAB_MANAGER",
    title: "Community Partnerships & Collaborations",
    description:
      "Managed collaborations between Web3 communities, coordinated partnership campaigns, events, announcements, and engagement activities.",
    link: "#",
    borderHover:
      "hover:border-cyber-pink hover:shadow-[0_0_15px_rgba(255,0,128,0.3)]",
    textColor: "text-cyber-pink",
  },

  {
    id: 4,
    tag: "DISCORD_MODERATOR",
    source: "MODERATION",
    title: "Community Management & Moderation",
    description:
      "Maintained active Web3 communities, supported members, resolved issues, enforced guidelines, and increased community engagement.",
    link: "#",
    borderHover:
      "hover:border-pixel-silver hover:shadow-[0_0_15px_rgba(192,192,192,0.3)]",
    textColor: "text-pixel-silver",
  },

  {
    id: 5,
    tag: "WEB3_NETWORKING",
    source: "NETWORKING",
    title: "Partnership Growth & Ecosystem Building",
    description:
      "Built valuable connections across Web3 projects and communities through relationship management and strategic networking.",
    link: "#",
    borderHover:
      "hover:border-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]",
    textColor: "text-green-400",
  },
];

  const handleDownload = (id) => {
    if (typeof window !== "undefined" && window.playConfirm) {
      window.playConfirm();
    }
    setDownloadCounts((prev) => ({
      ...prev,
      [id]: prev[id] + 1
    }));
    alert(`Initiating verified academic transmission link for paper #${id}...`);
  };

  const filteredPublications = publications.filter((pub) => {
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === "ALL" || pub.source === activeFilter;

    return matchesSearch && matchesFilter;
  });

 return (
  <section
    className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
    id="experience"
  >
    <h2 className="font-headline-md text-headline-md text-electric-cyan mb-8 text-center uppercase tracking-tighter">
      WEB3_EXPERIENCE
    </h2>

    {/* Search and Filters Controls */}
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-12 max-w-3xl mx-auto">
      <div className="w-full md:w-72 relative">
        <input
          type="text"
          placeholder="search web3 experience..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (typeof window !== "undefined" && window.playBeep) {
              window.playBeep(900, 0.03, "sine");
            }
          }}
          className="w-full border-2 border-outline-variant bg-surface-navy text-pixel-silver px-4 py-2 font-mono outline-none focus:border-electric-cyan transition-colors"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          "ALL",
          "NFT_RESEARCH",
          "ALPHA_CALLS",
          "COLLAB_MANAGER",
          "MODERATION",
          "NETWORKING",
        ].map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              if (typeof window !== "undefined" && window.playBeep) {
                window.playBeep(800, 0.05, "sine");
              }
            }}
            className={`px-3 py-1.5 border text-[11px] font-label-caps tracking-wider cursor-pointer transition-all ${
              activeFilter === filter
                ? "border-electric-cyan text-electric-cyan bg-electric-cyan/10"
                : "border-outline-variant text-pixel-silver hover:border-pixel-silver"
            }`}
          >
            {filter.replaceAll("_", " ")}
          </button>
        ))}
      </div>
    </div>

    {/* Experience Grid */}
    <div className="grid md:grid-cols-3 gap-8 text-left">
      {filteredPublications.map((pub) => (
        <div
          key={pub.id}
          className={`reveal active border-2 border-pixel-silver bg-surface-navy p-6 group transition-all duration-300 rounded-lg flex flex-col justify-between ${pub.borderHover}`}
        >
          <div>
            <span className="text-label-caps text-cyber-pink mb-4 block font-semibold">
              {pub.tag}
            </span>

            <h5 className="font-headline-sm text-headline-sm text-pixel-silver mb-4 group-hover:text-electric-cyan transition-colors">
              {pub.title}
            </h5>

            <p className="text-on-surface-variant font-body-md mb-6 leading-relaxed">
              {pub.description}
            </p>
          </div>

          <div className="flex justify-between items-center border-t border-outline-variant/30 pt-4 mt-auto">
            <button
              onClick={() => handleDownload(pub.id)}
              className={`inline-flex items-center gap-2 font-label-caps text-[11px] hover:underline cursor-pointer font-bold ${pub.textColor}`}
            >
              VIEW_DETAILS
              <span className="material-symbols-outlined text-sm">
                open_in_new
              </span>
            </button>

            <span className="text-[10px] text-on-surface-variant font-mono">
              COMPLETED: {downloadCounts[pub.id]}
            </span>
          </div>
        </div>
      ))}
    </div>

    {filteredPublications.length === 0 && (
      <div className="text-center py-12 text-on-surface-variant font-mono">
        NO WEB3 EXPERIENCE MATCHED YOUR SEARCH.
      </div>
    )}
  </section>
)};