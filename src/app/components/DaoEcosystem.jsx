"use client";

import Link from "next/link";
import React, { useState } from "react";
import Chessdao from "../assets/ChessDao.jpg";
import Iconzdao from "../assets/IconzDao.jpg";
import Image from "next/image";

export default function DaoEcosystem() {
  const [proposals, setProposals] = useState({
    chess: {
      id: "CDP-04",
      title: "Are they successful in providing alpha calls, giveaways, and whitelist opportunities to the community?",
      yesVotes: 124500,
      noVotes: 65200,
      userVoted: null,
    },
    iconz: {
      id: "IDP-11",
      title: "Launch NFT Alpha & Meme Token Research Hub",
      yesVotes: 89300,
      noVotes: 25100,
      userVoted: null,
    },
  });

  const castVote = (dao, voteType) => {
    const proposal = proposals[dao];
    if (proposal.userVoted) {
      alert(`You already voted on ${proposal.id}`);
      return;
    }

    setProposals((prev) => ({
      ...prev,
      [dao]: {
        ...prev[dao],
        userVoted: voteType,
        yesVotes:
          voteType === "yes" ? prev[dao].yesVotes + 1000 : prev[dao].yesVotes,
        noVotes:
          voteType === "no" ? prev[dao].noVotes + 1000 : prev[dao].noVotes,
      },
    }));
  };

  const getPercentages = (yes, no) => {
    const total = yes + no;
    return {
      yesPercent: Math.round((yes / total) * 100),
      noPercent: Math.round((no / total) * 100),
    };
  };

  const chessRatio = getPercentages(
    proposals.chess.yesVotes,
    proposals.chess.noVotes
  );
  const iconzRatio = getPercentages(
    proposals.iconz.yesVotes,
    proposals.iconz.noVotes
  );

  return (
    <section className="py-[100px] bg-surface-navy/50 relative" id="dao">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <h2 className="font-headline-md text-headline-md text-electric-cyan mb-8 text-center uppercase tracking-tighter">
          DAO_ECOSYSTEM
        </h2>

        {/* DAO Grid */}
        <div className="grid md:grid-cols-2 gap-8 text-left">

          {/* Chess DAO */}
          <div className="reveal active border-2 border-plasma-purple bg-background-obsidian p-8 relative group overflow-hidden rounded-lg flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-4">
              <span className="text-label-caps bg-plasma-purple text-background-obsidian px-3 py-1 font-bold">
                Co-Founder
              </span>
            </div>

            <div>
              <div className="mb-6">
                <Image
                  src={Chessdao}
                  alt="Chess DAO"
                  className="w-16 h-16 rounded-full border-2 border-plasma-purple"
                />
              </div>

              <div>
                  <h3 className="font-headline-sm text-headline-sm text-pixel-silver">
                    Chess Dao
                  </h3>
                  <span className="text-[11px] text-cyber-pink font-mono uppercase">
                    NFT • MEME • ALPHA • GIVEAWAYS
                  </span>
                </div>

              <p className="text-pixel-silver mb-8 leading-relaxed font-body-md">
                A leading NFT & Meme Coin community providing Alpha Calls, NFT Research,
                Airdrop Opportunities, Whitelist Spots, Giveaway Campaigns, Meme Token
                Discovery, and exclusive Web3 rewards for community members.
              </p>

              {/* Chess Proposal Panel */}
              <div className="border border-outline-variant bg-surface-navy/30 p-4 mb-6 rounded font-mono">
                <span className="text-[10px] text-plasma-purple font-semibold uppercase block mb-1">
                  ACTIVE_PROPOSAL: {proposals.chess.id}
                </span>

                <p className="text-pixel-silver text-[12px] mb-4 font-semibold leading-relaxed">
                  {proposals.chess.title}
                </p>

                {/* Voting Visualizer */}
                <div className="mb-4">
                  <div className="h-3 w-full bg-outline-variant flex rounded overflow-hidden">
                    <div
                      className="bg-electric-cyan h-full transition-all duration-500"
                      style={{ width: `${chessRatio.yesPercent}%` }}
                    />
                    <div
                      className="bg-red-500 h-full transition-all duration-500"
                      style={{ width: `${chessRatio.noPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-on-surface-variant mt-1.5 font-semibold">
                    <span>
                      YES: {chessRatio.yesPercent}% (
                      {proposals.chess.yesVotes.toLocaleString()} votes)
                    </span>
                    <span>
                      NO: {chessRatio.noPercent}% (
                      {proposals.chess.noVotes.toLocaleString()} votes)
                    </span>
                  </div>
                </div>

                {/* Chess Stats */}
                <div className="space-y-1 text-[12px] text-pixel-silver mb-4">
                  <p>🎁 Giveaways Distributed: 500+</p>
                  <p>🚀 NFT Alpha Calls: 300+</p>
                  <p>💰 Meme Coin Alpha: 150+</p>
                  <p>🎟️ Whitelist Spots Shared: 2000+</p>
                  <p>🪂 Airdrop Opportunities: 100+</p>
                  <p>👥 Community Members: 25K+</p>
                </div>

                {/* Voting Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => castVote("chess", "yes")}
                    disabled={proposals.chess.userVoted !== null}
                    className={`flex-1 text-[10px] py-1.5 border font-label-caps tracking-wider cursor-pointer active:scale-95 transition-all ${
                      proposals.chess.userVoted === "yes"
                        ? "bg-electric-cyan text-background-obsidian border-electric-cyan font-bold"
                        : "border-electric-cyan text-electric-cyan hover:bg-electric-cyan/15 disabled:opacity-40"
                    }`}
                  >
                    VOTE_YES
                  </button>
                  <button
                    onClick={() => castVote("chess", "no")}
                    disabled={proposals.chess.userVoted !== null}
                    className={`flex-1 text-[10px] py-1.5 border font-label-caps tracking-wider cursor-pointer active:scale-95 transition-all ${
                      proposals.chess.userVoted === "no"
                        ? "bg-red-500 text-white border-red-500 font-bold"
                        : "border-red-500 text-red-500 hover:bg-red-500/15 disabled:opacity-40"
                    }`}
                  >
                    VOTE_NO
                  </button>
                </div>
              </div>
            </div>

            <Link
              href="https://x.com/chessdaoo"
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-plasma-purple py-2 text-plasma-purple font-label-caps hover:bg-plasma-purple hover:text-white transition-all text-center w-full"
            >
              JOIN_CHESS_DAO
            </Link>
          </div>

          {/* Iconz DAO */}
          <div className="reveal active border-2 border-cyber-pink bg-background-obsidian p-8 relative group overflow-hidden rounded-lg flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-4">
              <span className="text-label-caps bg-cyber-pink text-background-obsidian px-3 py-1 font-bold">
                CO_FOUNDER
              </span>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-4">
                <Image
                  src={Iconzdao}
                  alt="ICONZ DAO"
                  className="w-16 h-16 rounded-full border-2 border-cyber-pink object-cover"
                />
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-pixel-silver">
                    ICONZ DAO
                  </h3>
                  <span className="text-[11px] text-cyber-pink font-mono uppercase">
                    NFT • MEME • ALPHA • GIVEAWAYS
                  </span>
                </div>
              </div>

              <p className="text-pixel-silver mb-8 leading-relaxed font-body-md">
                Community-driven Web3 DAO focused on NFT alpha calls, whitelist
                opportunities, meme token discoveries, airdrop hunting, ecosystem
                research, exclusive giveaways, and early-stage project exposure.
                Helping members discover opportunities before mainstream attention.
              </p>

              {/* Iconz Proposal Panel */}
              <div className="border border-outline-variant bg-surface-navy/30 p-4 mb-6 rounded font-mono">
                <span className="text-[10px] text-cyber-pink font-semibold uppercase block mb-1">
                  ACTIVE_PROPOSAL: {proposals.iconz.id}
                </span>

                <p className="text-pixel-silver text-[12px] mb-4 font-semibold leading-relaxed">
                  {proposals.iconz.title}
                </p>

                {/* Voting Visualizer */}
                <div className="mb-4">
                  <div className="h-3 w-full bg-outline-variant flex rounded overflow-hidden">
                    <div
                      className="bg-electric-cyan h-full transition-all duration-500"
                      style={{ width: `${iconzRatio.yesPercent}%` }}
                    />
                    <div
                      className="bg-red-500 h-full transition-all duration-500"
                      style={{ width: `${iconzRatio.noPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-on-surface-variant mt-1.5 font-semibold">
                    <span>
                      YES: {iconzRatio.yesPercent}% (
                      {proposals.iconz.yesVotes.toLocaleString()} votes)
                    </span>
                    <span>
                      NO: {iconzRatio.noPercent}% (
                      {proposals.iconz.noVotes.toLocaleString()} votes)
                    </span>
                  </div>
                </div>

                {/* DAO Features */}
                <div className="grid grid-cols-2 gap-2 text-[10px] mb-4">
                  <div className="border border-cyber-pink/30 p-2 text-center">NFT_ALPHA</div>
                  <div className="border border-cyber-pink/30 p-2 text-center">WL_SPOTS</div>
                  <div className="border border-cyber-pink/30 p-2 text-center">MEME_TOKENS</div>
                  <div className="border border-cyber-pink/30 p-2 text-center">GIVEAWAYS</div>
                </div>

                {/* Voting Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => castVote("iconz", "yes")}
                    disabled={proposals.iconz.userVoted !== null}
                    className={`flex-1 text-[10px] py-1.5 border font-label-caps tracking-wider cursor-pointer active:scale-95 transition-all ${
                      proposals.iconz.userVoted === "yes"
                        ? "bg-electric-cyan text-background-obsidian border-electric-cyan font-bold"
                        : "border-electric-cyan text-electric-cyan hover:bg-electric-cyan/15 disabled:opacity-40"
                    }`}
                  >
                    VOTE_YES
                  </button>
                  <button
                    onClick={() => castVote("iconz", "no")}
                    disabled={proposals.iconz.userVoted !== null}
                    className={`flex-1 text-[10px] py-1.5 border font-label-caps tracking-wider cursor-pointer active:scale-95 transition-all ${
                      proposals.iconz.userVoted === "no"
                        ? "bg-red-500 text-white border-red-500 font-bold"
                        : "border-red-500 text-red-500 hover:bg-red-500/15 disabled:opacity-40"
                    }`}
                  >
                    VOTE_NO
                  </button>
                </div>
              </div>
            </div>

            <Link
              href="https://x.com/IconzDa0"
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-cyber-pink py-2 text-cyber-pink font-label-caps hover:bg-cyber-pink hover:text-white transition-all text-center w-full"
            >
              JOIN_ICONZ_DAO
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}