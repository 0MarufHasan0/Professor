"use client";

import Link from "next/link";
import React, { useState, useEffect, useCallback } from "react";


export default function CollabForm() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [transmissionCompleted, setTransmissionCompleted] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [isMounted, setIsMounted] = useState(false); // ✅ track client mount

  // ✅ Only runs on client — safe to use window here
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ✅ Wrapped in useCallback, guards window access via isMounted
  const playBeep = useCallback((freq, vol, type) => {
    if (!isMounted) return;
    window.playBeep?.(freq, vol, type);
  }, [isMounted]);

  const handleInputBeep = useCallback(() => {
    playBeep(850, 0.03, "sine");
  }, [playBeep]);

  const handleButtonClick = useCallback(() => {
    playBeep(600, 0.05, "square");
  }, [playBeep]);

  const initTransmission = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (isMounted) window.playError?.();
      alert("ERROR: Required fields SENDER_NAME, SENDER_EMAIL, and MESSAGE_PACKET cannot be empty.");
      return;
    }
    if (isMounted) window.playConfirm?.();
    setIsTransmitting(true);
    setProgress(0);
    setTransmissionCompleted(false);
  };

  useEffect(() => {
    if (!isTransmitting) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTransmitting(false);
          setTransmissionCompleted(true);
          // ✅ txHash is only set client-side inside useEffect — no SSR mismatch
          setTxHash(
            "0x" +
              [...Array(16)]
                .map(() => Math.floor(Math.random() * 16).toString(16))
                .join("")
                .toUpperCase()
          );
          window.playConfirm?.();
          return 100;
        }
        window.playBeep?.(400 + prev * 8, 0.02, "sawtooth");
        return prev + 10;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isTransmitting]);

  const resetTransmission = () => {
    setFormData({ name: "", email: "", message: "" });
    setTransmissionCompleted(false);
    setTxHash("");
    setProgress(0);
    window.playBeep?.(700, 0.04, "sine");
  };

  // ✅ Don't render anything interactive until client has mounted
  // This prevents SSR/client HTML mismatch entirely
  if (!isMounted) {
    return (
      <section className="py-[100px] px-margin-mobile text-center max-w-4xl mx-auto" id="contact">
        <div className="reveal active">
          <h2
            className="glitch font-headline-md text-headline-md md:text-headline-lg text-cyber-pink mb-12"
            data-text="WANT_TO_COLLAB?"
          >
            WANT_TO_COLLAB?
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className="py-[100px] px-margin-mobile text-center max-w-4xl mx-auto" id="contact">
      <div className="reveal active">
        <h2
          className="glitch font-headline-md text-headline-md md:text-headline-lg text-cyber-pink mb-12"
          data-text="WANT_TO_COLLAB?"
        >
          WANT_TO_COLLAB?
        </h2>

        {!showForm ? (
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button
              onClick={() => { handleButtonClick(); setShowForm(true); }}
              className="px-10 py-5 rounded-full border-2 border-electric-cyan text-electric-cyan font-headline-sm hover:glow-sm transition-all bg-surface-navy/50 cursor-pointer text-center"
            >
              PARTNER_INIT
            </button>

           <Link
  href="https://x.com/mr_prof_nft"
  target="_blank"
  rel="noopener noreferrer"
>
  <button
    onClick={handleButtonClick}
    className="px-10 py-5 rounded-full border-2 border-cyber-pink text-cyber-pink font-headline-sm hover:glow-sm transition-all bg-surface-navy/50 cursor-pointer text-center"
  >
    SEND_DM
  </button>
</Link>
          </div>
        ) : (
          <div className="border-2 border-pixel-silver bg-surface-navy p-6 md:p-8 max-w-2xl mx-auto shadow-[inset_0_0_20px_rgba(0,245,255,0.05),0_0_20px_rgba(255,0,128,0.1)] rounded-lg text-left">
            <div className="flex justify-between items-center border-b border-outline-variant pb-3 mb-6">
              <span className="text-cyber-pink font-headline-sm text-[12px] uppercase">
                NODE_TRANSMITTER: COLLAB_CHANNEL
              </span>
              <button
                onClick={() => { handleButtonClick(); setShowForm(false); resetTransmission(); }}
                className="text-pixel-silver hover:text-red-500 font-label-caps text-[11px] cursor-pointer"
              >
                ABORT_CONN
              </button>
            </div>

            {!isTransmitting && !transmissionCompleted && (
              <form onSubmit={initTransmission} className="space-y-6 font-mono text-pixel-silver">
                <div>
                  <label className="block text-[11px] uppercase text-electric-cyan mb-2 font-semibold">
                    SENDER_NAME.EXE
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }); handleInputBeep(); }}
                    placeholder="Enter your name..."
                    className="w-full bg-background-obsidian border-2 border-outline-variant px-4 py-2 text-white focus:border-electric-cyan outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase text-electric-cyan mb-2 font-semibold">
                    SENDER_EMAIL.SYS
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); handleInputBeep(); }}
                    placeholder="Enter email node address..."
                    className="w-full bg-background-obsidian border-2 border-outline-variant px-4 py-2 text-white focus:border-electric-cyan outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase text-electric-cyan mb-2 font-semibold">
                    MESSAGE_PACKET.DAT
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => { setFormData({ ...formData, message: e.target.value }); handleInputBeep(); }}
                    placeholder="Type collaboration proposal..."
                    className="w-full bg-background-obsidian border-2 border-outline-variant px-4 py-2 text-white focus:border-electric-cyan outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border-2 border-cyber-pink text-cyber-pink py-3 font-headline-sm text-[13px] hover:bg-cyber-pink hover:text-black transition-all cursor-pointer font-bold uppercase text-center"
                >
                  TRANSMIT_SECURE
                </button>
              </form>
            )}

            {isTransmitting && (
              <div className="py-12 font-mono text-pixel-silver text-center">
                <span className="text-electric-cyan block mb-4 animate-pulse">
                  ENCRYPTING & TRANSMITTING MESSAGE PACKETS...
                </span>
                <div className="h-6 w-full border-2 border-pixel-silver bg-background-obsidian flex p-[2px] mb-4">
                  <div
                    className="bg-electric-cyan h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>PACKETS: {progress * 10} / 1000 KB</span>
                  <span>PROGRESS: {progress}%</span>
                </div>
              </div>
            )}

            {transmissionCompleted && (
              <div className="py-8 font-mono text-pixel-silver text-left space-y-4">
                <div className="flex items-center gap-2 text-cyber-pink">
                  <span className="material-symbols-outlined text-2xl animate-pulse">verified</span>
                  <span className="font-headline-sm text-[14px]">TRANSMISSION SUCCESSFUL</span>
                </div>

                <div className="bg-background-obsidian border border-outline-variant p-4 text-[12px] space-y-2">
                  <p><span className="text-electric-cyan font-bold">STATUS:</span> RECEIVED_BY_NODAL_BUFFER</p>
                  <p className="break-all"><span className="text-electric-cyan font-bold">TX_HASH:</span> {txHash}</p>
                  <p><span className="text-electric-cyan font-bold">PROTOCOL:</span> TLS_AES_256_GCM</p>
                </div>

                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Your transmission packets have been cryptographically signed and stored in Dhaka Nodal Point's mail spool. The professor's responder daemon will process and acknowledge soon.
                </p>

                <Link href="https://x.com/mr_prof_nft" target="_blank" rel="noopener noreferrer">
                  <button
                    onClick={resetTransmission}
                    className="w-full border border-pixel-silver text-pixel-silver py-2 hover:bg-pixel-silver/10 transition-colors cursor-pointer text-center text-[12px]"
                  >
                    VIEW_PROF_RESPONDER
                  </button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}