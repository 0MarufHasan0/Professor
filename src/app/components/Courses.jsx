"use client";

import React, { useState } from "react";

export default function Courses() {
 const [activeCourse, setActiveCourse] = useState("NFT_RESEARCH");
const [activeTab, setActiveTab] = useState("overview");

const SERVICE_DATA = {
NFT_RESEARCH: {
  code: "NFT",
  title: "NFT_RESEARCH",
  semester: "ACTIVE",
  icon: "token",
  color: "border-electric-cyan text-electric-cyan",
  overview:
    "Professional NFT researcher specializing in market analysis, mint tracking, holder behavior evaluation, project validation, and ecosystem research.",

  curriculum: [
    { week: "01", topic: "NFT Market Research" },
    { week: "02", topic: "Mint Analysis & WL Research" },
    { week: "03", topic: "Holder & Community Analysis" },
    { week: "04", topic: "Project Due Diligence" }
  ],

  resources: [
    "Market Analysis",
    "Mint Research",
    "Project Validation"
  ]
},

COLLAB_MANAGER: {
  code: "COLLAB",
  title: "COLLAB_MANAGER",
  semester: "ACTIVE",
  icon: "groups",
  color: "border-plasma-purple text-plasma-purple",
  overview:
    "Managing Web3 collaborations, partnership campaigns, Twitter Spaces, community events, giveaways, and ecosystem growth initiatives.",

  curriculum: [
    { week: "01", topic: "Partnership Outreach" },
    { week: "02", topic: "Collab Campaign Management" },
    { week: "03", topic: "Twitter Spaces & Events" },
    { week: "04", topic: "Community Growth Strategy" }
  ],

  resources: [
    "Collaboration Management",
    "Partnership Building",
    "Event Coordination"
  ]
},

DISCORD_MANAGER: {
  code: "DISCORD",
  title: "DISCORD_SETUP",
  semester: "ACTIVE",
  icon: "forum",
  color: "border-cyan-400 text-cyan-400",
  overview:
    "Creating and managing professional Discord servers for NFT and Web3 projects including bots, permissions, security, tickets, and engagement systems.",

  curriculum: [
    { week: "01", topic: "Discord Server Creation" },
    { week: "02", topic: "Roles & Permission Setup" },
    { week: "03", topic: "Bot Configuration" },
    { week: "04", topic: "Security & Verification System" }
  ],

  resources: [
    "Discord Setup",
    "Bot Integration",
    "Server Security"
  ]
},

MODERATION: {
  code: "MOD",
  title: "COMMUNITY_MODERATION",
  semester: "ACTIVE",
  icon: "admin_panel_settings",
  color: "border-pixel-silver text-pixel-silver",
  overview:
    "Experienced moderator managing NFT and Web3 communities, maintaining engagement, handling support, and enforcing community standards.",

  curriculum: [
    { week: "01", topic: "Discord Moderation" },
    { week: "02", topic: "Member Support" },
    { week: "03", topic: "Community Management" },
    { week: "04", topic: "Conflict Resolution" }
  ],

  resources: [
    "Community Support",
    "Moderation Services",
    "Event Management"
  ]
},

SOCIAL_MANAGER: {
  code: "SOCIAL",
  title: "SOCIAL_MEDIA_MANAGER",
  semester: "ACTIVE",
  icon: "campaign",
  color: "border-green-400 text-green-400",
  overview:
    "Managing social media presence for NFT and Web3 brands through content strategy, engagement growth, campaigns, and community interaction.",

  curriculum: [
    { week: "01", topic: "Content Planning" },
    { week: "02", topic: "Community Engagement" },
    { week: "03", topic: "Twitter/X Growth Strategy" },
    { week: "04", topic: "Brand Awareness Campaigns" }
  ],

  resources: [
    "Social Media Management",
    "Content Strategy",
    "Brand Growth"
  ]
}
};
  const handleCourseClick = (code) => {
    setActiveCourse(code);
    setActiveTab("overview");
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(850, 0.05, "sine");
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(950, 0.04, "sine");
    }
  };

  const handleDownloadFile = (fileName) => {
    if (typeof window !== "undefined" && window.playConfirm) {
      window.playConfirm();
    }
    alert(`Transferring file packet: ${fileName} from Dhaka Nodal Point...`);
  };

 return (
  <section
    className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
    id="services"
  >
    <h2 className="font-headline-md text-headline-md text-plasma-purple mb-12 text-center uppercase tracking-tighter">
      WEB3_SERVICES
    </h2>

    <div className="grid md:grid-cols-3 gap-8 text-left">

      {/* LEFT SIDEBAR */}
      <div className="md:col-span-1 space-y-4">
        {Object.keys(SERVICE_DATA).map((key) => {
          const service = SERVICE_DATA[key];
          const isSelected = activeCourse === key;

          return (
            <div
              key={key}
              onClick={() => handleCourseClick(key)}
              className={`p-5 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                isSelected
                  ? "border-electric-cyan shadow-[0_0_15px_rgba(0,245,255,0.25)]"
                  : "border-outline-variant hover:border-pixel-silver"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 flex items-center justify-center border rounded-md ${service.color}`}
                >
                  <span className="material-symbols-outlined">
                    {service.icon}
                  </span>
                </div>

                <div>
                  <h4 className="text-electric-cyan font-semibold text-sm">
                    {service.title}
                  </h4>

                  <p className="text-[10px] text-on-surface-variant font-mono">
                    STATUS: {service.semester}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RIGHT CONTENT */}
      <div className="md:col-span-2 border-2 border-pixel-silver bg-surface-navy p-6 rounded-lg">

        {/* Tabs */}
        <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-6 flex-wrap gap-4">
          <span className="text-plasma-purple font-headline-sm text-[12px] uppercase">
            SERVICE_DATA: {SERVICE_DATA[activeCourse].code}
          </span>

          <div className="flex gap-2">
            {["overview", "experience", "resources"].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`px-3 py-1 border text-[10px] transition-colors ${
                  activeTab === tab
                    ? "border-electric-cyan text-electric-cyan bg-electric-cyan/10"
                    : "border-outline-variant text-pixel-silver"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <p className="text-pixel-silver leading-relaxed">
              {SERVICE_DATA[activeCourse].overview}
            </p>

            <div className="mt-4 text-[12px] text-on-surface-variant font-mono">
              <p>• WEB3 SPECIALIST</p>
              <p>• NFT RESEARCHER</p>
              <p>• 2+ YEARS EXPERIENCE</p>
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {activeTab === "experience" && (
          <div className="space-y-3">
            {SERVICE_DATA[activeCourse].curriculum.map((item) => (
              <div
                key={item.week}
                className="flex gap-4 py-2 border-b border-outline-variant/30"
              >
                <span className="text-cyber-pink font-bold">
                  SERVICE_{item.week}
                </span>

                <span className="text-pixel-silver">{item.topic}</span>
              </div>
            ))}
          </div>
        )}

        {/* RESOURCES */}
        {activeTab === "resources" && (
          <div className="space-y-3">
            {SERVICE_DATA[activeCourse].resources.map((file, index) => (
              <div
                key={index}
                className="flex justify-between items-center border border-outline-variant px-3 py-2"
              >
                <span className="text-pixel-silver">{file}</span>

                <button
                  onClick={() => handleDownloadFile(file)}
                  className="border border-electric-cyan px-3 py-1 text-electric-cyan hover:bg-electric-cyan/10"
                >
                  VIEW_INFO
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-outline-variant pt-4 mt-6 flex justify-between text-[10px] text-on-surface-variant font-mono">
          <span>STATUS: AVAILABLE_FOR_WORK</span>
          <span>FOCUS: WEB3 & NFT ECOSYSTEM</span>
        </div>

      </div>
    </div>
  </section>
)};