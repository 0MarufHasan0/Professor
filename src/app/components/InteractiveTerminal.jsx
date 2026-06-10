"use client";

import React, { useState, useEffect, useRef } from "react";

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { text: "MARUF_HASAN.EXE [Version 4.0.24]", type: "system" },
    { text: "Establish Nodal Connection... SUCCESSFUL.", type: "system" },
    { text: "Type 'help' for a list of available operations.", type: "prompt" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const terminalEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  const handleSound = (type = "beep") => {
    if (typeof window !== "undefined") {
      if (type === "confirm" && window.playConfirm) window.playConfirm();
      else if (type === "error" && window.playError) window.playError();
      else if (window.playBeep) window.playBeep(700, 0.04, "sine");
    }
  };

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const command = inputValue.trim().toLowerCase();
      const newHistory = [...history, { text: `guest@maruf-hasan:~$ ${inputValue}`, type: "user" }];
      
      setInputValue("");
      handleSound("confirm");

      if (command === "") {
        setHistory(newHistory);
        return;
      }

      setTimeout(() => {
        let response = [];
       switch (command) {
  case "help":
    response = [
      { text: "AVAILABLE COMMANDS:", type: "success" },
      { text: "  about       - View profile information.", type: "info" },
      { text: "  skills      - View Web3 skills.", type: "info" },
      { text: "  projects    - View Web3 experience.", type: "info" },
      { text: "  motivation  - Show Web3 motivation quote.", type: "info" },
      { text: "  contact     - Contact information.", type: "info" },
      { text: "  clear       - Clear terminal.", type: "info" }
    ];
    break;

  case "about":
    response = [
      { text: "PROFILE INFORMATION:", type: "success" },
      { text: "  NAME:        MARUF HASAN", type: "info" },
      { text: "  ROLE:        Web3 Moderator & Collab Manager", type: "info" },
      { text: "  LOCATION:    Bangladesh", type: "info" },
      { text: "  EXPERIENCE:  Community Growth & Partnership Building", type: "info" },
      { text: "  MISSION:     Building strong communities in Web3.", type: "info" },
      { text: "  QUOTE:       Building communities today for the decentralized future tomorrow.", type: "info" }
    ];
    break;

  case "skills":
    response = [
      { text: "WEB3 SKILLS:", type: "success" },
      { text: "  • Discord Moderation", type: "info" },
      { text: "  • Community Management", type: "info" },
      { text: "  • Collab Management", type: "info" },
      { text: "  • Partnership Outreach", type: "info" },
      { text: "  • Event Coordination", type: "info" },
      { text: "  • Community Growth", type: "info" },
      { text: "  • Web3 Community Support", type: "info" }
    ];
    break;

  case "projects":
    response = [
      { text: "WEB3 EXPERIENCE:", type: "success" },
      { text: "  • Managed and moderated Web3 communities.", type: "info" },
      { text: "  • Organized community events and campaigns.", type: "info" },
      { text: "  • Handled partnership and collaboration requests.", type: "info" },
      { text: "  • Supported NFT and Web3 ecosystem growth.", type: "info" },
      { text: "  • Built engagement strategies for online communities.", type: "info" }
    ];
    break;

  case "motivation":
    response = [
      { text: "WEB3 MOTIVATION:", type: "success" },
      { text: "  Communities are the backbone of Web3.", type: "info" },
      { text: "  Collaboration creates opportunities.", type: "info" },
      { text: "  Every contribution strengthens decentralization.", type: "info" },
      { text: "  Together we build the future of the internet.", type: "info" }
    ];
    break;

  case "contact":
    response = [
      { text: "CONTACT INFORMATION:", type: "success" },
      { text: "  EMAIL:     14marufhasan12@gmail.com", type: "info" },
      { text: "  X/TWITTER: @Mr_Prof_NFT", type: "info" },
      { text: "  STATUS:    Open For Partnerships & Collaborations", type: "info" }
    ];
    break;

  case "clear":
    setHistory([]);
    return;

  default:
    handleSound("error");
    response = [
      { text: `ERROR: COMMAND NOT FOUND '${command}'`, type: "error" },
      { text: "Type 'help' to see available commands.", type: "prompt" }
    ];
}

        setHistory([...newHistory, ...response]);
      }, 150);
    }
  };

  const colorMap = {
    system: "text-plasma-purple font-label-caps",
    prompt: "text-pixel-silver font-body-md",
    user: "text-electric-cyan font-body-md",
    info: "text-pixel-silver font-body-md",
    success: "text-cyber-pink font-headline-sm text-[12px] uppercase mb-1 mt-2",
    error: "text-error font-body-lg"
  };

  return (
    <div className="w-full border-2 border-pixel-silver bg-surface-navy p-6 shadow-[inset_0_0_20px_rgba(0,245,255,0.1),0_0_15px_rgba(0,245,255,0.2)] rounded-lg">
      <div className="flex justify-between items-center border-b border-outline-variant pb-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-cyber-pink rounded-full"></span>
          <span className="w-3 h-3 bg-electric-cyan rounded-full"></span>
          <span className="w-3 h-3 bg-plasma-purple rounded-full"></span>
          <span className="font-label-caps text-label-caps text-pixel-silver ml-2">CORE_TERMINAL.SH</span>
        </div>
        <span className="text-[10px] text-electric-cyan font-mono animate-pulse">ACTIVE_NODE</span>
      </div>

      <div className="h-64 overflow-y-auto font-mono text-left space-y-1 mb-4 custom-scrollbar pr-2 select-text">
        {history.map((line, idx) => (
          <div key={idx} className={`${colorMap[line.type] || "text-on-background"}`}>
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <div className="flex items-center border-t border-outline-variant pt-3">
        <span className="text-electric-cyan mr-2 font-mono">guest@maruf-hasan:~$</span>
        <input
          type="text"
          className="flex-1 bg-transparent border-none outline-none text-electric-cyan font-mono focus:ring-0 p-0"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            handleSound("beep");
          }}
          onKeyDown={handleCommand}
          placeholder="type a command..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>
    </div>
  );
}
