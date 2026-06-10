"use client";

import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import InteractiveTerminal from "./components/InteractiveTerminal";
import ResearchChips from "./components/ResearchChips";
import Publications from "./components/Publications";
import Courses from "./components/Courses";
import FieldOperations from "./components/FieldOperations";
import DaoEcosystem from "./components/DaoEcosystem";
import CollabForm from "./components/CollabForm";
import AudioConsole from "./components/AudioConsole";
import Footer from "./components/Footer";
import Divider from "./components/Divider";

export default function Home() {
  const handleFollowXClick = () => {
    if (typeof window !== "undefined" && window.playConfirm) {
      window.playConfirm();
    }
    window.open("https://x.com", "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Scanline visual overlay */}
      <div className="scanlines"></div>

      {/* Global synthesized audio player and beep generator */}
      <AudioConsole />

      {/* Navigation Header */}
      <Header />

      <main className="pt-24 overflow-x-hidden">
        {/* Hero Section */}
        <Hero />

        <Divider />

        {/* About Section */}
        <About />

        <Divider />

        {/* Interactive Terminal Section */}
        <section 
          className="py-[100px] px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto" 
          id="terminal"
        >
          <div className="reveal active text-center">
            <h2 className="font-headline-md text-headline-md text-electric-cyan mb-8 uppercase tracking-tighter">
              SYSTEM_TERMINAL
            </h2>
            <p className="font-body-lg text-body-lg text-pixel-silver mb-8 max-w-2xl mx-auto leading-relaxed">
              Access the verified nodal command console to directly query identity credentials, project registers, and database structures.
            </p>
            <InteractiveTerminal />
          </div>
        </section>

        <Divider />

        {/* Research Fields Operations */}
        <ResearchChips />

        <Divider />

        {/* Publications Catalog */}
        <Publications />

        <Divider />

        {/* Courses Folder Panel */}
        <Courses />

        <Divider />

        {/* Field Operations Portal */}
        <FieldOperations />

        <Divider />

        {/* DAO Ecosystem Governance Simulation */}
        <DaoEcosystem />

        <Divider />

        {/* Contact Transmission Form */}
        <CollabForm />

        <Divider />

        {/* Follow X Node Callout */}
        <section 
          className="py-[100px] px-margin-mobile text-center bg-surface-container-lowest border-y-2 border-pixel-silver" 
          id="follow-x"
        >
          <div className="reveal active flex flex-col items-center">
            <div className="w-32 h-32 mb-8 text-electric-cyan drop-shadow-[0_0_20px_rgba(0,245,255,0.5)]">
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.404Z"></path>
              </svg>
            </div>
            <h2 className="font-headline-md text-headline-md text-pixel-silver mb-2">FOLLOW ME</h2>
            <p className="font-headline-sm text-headline-sm text-plasma-purple mb-12">Mr.Professor</p>
            
            <button 
              onClick={handleFollowXClick}
              href="https://x.com/mr_prof_nft"
              className="px-12 py-6 bg-electric-cyan text-background-obsidian font-headline-sm hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,245,255,0.4)] cursor-pointer select-none"
            >
              FOLLOW_ON_X
            </button>
          </div>
        </section>
      </main>

      {/* Footer verified seals */}
      <Footer />
    </>
  );
}
