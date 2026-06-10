"use client";

import React, { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "CORE_DATA", id: "about" },
    { label: "TERMINAL", id: "terminal" },
    { label: "EXPERTISE", id: "research" },
    { label: "Experience", id: "experience" },
    { label: "Services", id: "services" },
    { label: "OPERATIONS", id: "operations" },
    { label: "Web3 Dao", id: "dao" },
    { label: "CONTACT", id: "contact" }
  ];

  // Intersection Observer to update active navigation item
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(900, 0.05, "sine");
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(700, 0.06, "square");
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-md border-b-2 border-pixel-silver shadow-[0_0_10px_rgba(0,245,255,0.3)]">
      <div className="flex justify-between items-center h-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => handleNavClick("hero")}
        >
          <span className="material-symbols-outlined text-electric-cyan">terminal</span>
          <h1 className="font-headline-sm text-headline-sm text-electric-cyan tracking-tighter">
            PROF. MARUF HASAN
          </h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 lg:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-label-caps text-label-caps cursor-pointer pb-1 border-b-2 transition-all duration-300 ${
                activeSection === item.id
                  ? "text-electric-cyan border-electric-cyan"
                  : "text-pixel-silver border-transparent hover:text-electric-cyan"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Navigation Trigger */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-electric-cyan focus:outline-none cursor-pointer"
        >
          <span className="material-symbols-outlined">
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-t-2 border-pixel-silver bg-surface-container-lowest p-6 space-y-4">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-label-caps text-label-caps text-left py-2 border-l-2 pl-3 transition-colors ${
                  activeSection === item.id
                    ? "text-electric-cyan border-electric-cyan bg-surface-navy/30"
                    : "text-pixel-silver border-transparent hover:text-electric-cyan"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
