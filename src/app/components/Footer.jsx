"use client";

import React from "react";

export default function Footer() {
  const handleLinkClick = () => {
    if (typeof window !== "undefined" && window.playBeep) {
      window.playBeep(1000, 0.05, "sine");
    }
  };

  return (
    <footer className="w-full py-12 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-t-2 border-pixel-silver">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-gutter">
        <div className="reveal active">
          <p className="font-label-caps text-label-caps text-pixel-silver mb-2">CONTACT_NODE</p>
          <p className="font-body-md text-body-md text-electric-cyan">HQ: NODAL_POINT_Web3</p>
          <p className="font-body-md text-body-md text-pixel-silver mt-4">
            © 2026 Professor // ALL_RIGHTS_RESERVED
          </p>
        </div>

        <div className="reveal active flex flex-wrap gap-8">
          <a
            onClick={handleLinkClick}
            className="text-pixel-silver hover:text-cyber-pink transition-all font-label-caps text-label-caps cursor-pointer"
            href="https://x.com/mr_prof_nft"
            target="_blank"
            rel="noopener noreferrer"
          >
            X_LINK
          </a>
          <a
            onClick={handleLinkClick}
            className="text-pixel-silver hover:text-cyber-pink transition-all font-label-caps text-label-caps cursor-pointer"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB_REPO
          </a>
          <a
            onClick={handleLinkClick}
            className="text-pixel-silver hover:text-cyber-pink transition-all font-label-caps text-label-caps cursor-pointer"
            href="https://docs.google.com/forms/d/e/1FAIpQLSc6zmP1DqTjcgKHIaw4U1rvu-08Ac7Jj7M7LfVMSMs8VAf-Gw/viewform"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discord_SERVER
          </a>
        </div>

        <div className="reveal active text-right hidden md:block">
          <div className="flex items-center gap-2 justify-end mb-2">
            <span className="material-symbols-outlined text-electric-cyan">terminal</span>
            <h1 className="font-headline-sm text-headline-sm text-electric-cyan">
              MARUF_HASAN.EXE
            </h1>
          </div>
          <span className="text-label-caps text-on-surface-variant">
            CORE_IDENTITY_VERIFIED
          </span>
        </div>
      </div>
    </footer>
  );
}
