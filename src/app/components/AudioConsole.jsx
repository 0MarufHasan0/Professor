"use client";

import React, { useState, useEffect, useRef } from "react";

export default function AudioConsole() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.2); // Default volume low
  const [isClient, setIsClient] = useState(false);
  const audioCtxRef = useRef(null);
  const mainGainRef = useRef(null);
  const bassOscRef = useRef(null);
  const padOscRef = useRef(null);
  const schedulerIntervalRef = useRef(null);

  useEffect(() => {
    setIsClient(true);

    // Register helper in window for other components to trigger retro beeps
    if (typeof window !== "undefined") {
      window.playBeep = (freq = 800, duration = 0.08, type = "sine") => {
        try {
          if (!audioCtxRef.current) {
            audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
          }
          const ctx = audioCtxRef.current;
          if (ctx.state === "suspended") {
            // Context is suspended by browser autoplay policy
            return;
          }
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(volume * 0.5, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + duration);
        } catch (e) {
          // Fail silently if audio blocked
        }
      };

      window.playConfirm = () => {
        if (window.playBeep) {
          window.playBeep(600, 0.05, "square");
          setTimeout(() => {
            window.playBeep(1200, 0.1, "square");
          }, 60);
        }
      };

      window.playError = () => {
        if (window.playBeep) {
          window.playBeep(150, 0.15, "sawtooth");
        }
      };
    }

    return () => {
      stopSynthesizer();
    };
  }, [volume]);

  // Handle local click sound
  const handleInteract = (type = "beep") => {
    if (typeof window === "undefined") return;
    if (type === "confirm" && window.playConfirm) window.playConfirm();
    else if (type === "error" && window.playError) window.playError();
    else if (window.playBeep) window.playBeep(900, 0.05, "sine");
  };

  const startSynthesizer = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create a master volume controller
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(volume, ctx.currentTime);
      mainGain.connect(ctx.destination);
      mainGainRef.current = mainGain;

      // Pulse a retro synth bassline
      let step = 0;
      // Notes: A1 (55Hz), C2 (65.4Hz), G1 (49Hz), F1 (43.6Hz)
      const bassNotes = [55.00, 55.00, 65.41, 65.41, 49.00, 49.00, 43.65, 43.65];
      const padNotes = [
        [110, 165, 220], // Am
        [130.8, 196, 261.6], // C
        [98, 146.8, 196], // G
        [87.3, 130.8, 174.6] // F
      ];

      // Schedule synth pulse loop
      const runScheduler = () => {
        const nextTime = ctx.currentTime;
        
        // Synth Bass Pulse
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(bassNotes[step % bassNotes.length], nextTime);
        
        // Volume envelope
        gain.gain.setValueAtTime(0.5, nextTime);
        gain.gain.exponentialRampToValueAtTime(0.01, nextTime + 0.4);
        
        osc.connect(gain);
        gain.connect(mainGain);
        osc.start(nextTime);
        osc.stop(nextTime + 0.4);

        // Ambient Pad chord change every 4 beats
        if (step % 4 === 0) {
          const chordIndex = Math.floor(step / 4) % padNotes.length;
          const notes = padNotes[chordIndex];
          
          // Generate active pad voices
          notes.forEach((freq, idx) => {
            const padOsc = ctx.createOscillator();
            const padGain = ctx.createGain();
            
            padOsc.type = "sine";
            padOsc.frequency.setValueAtTime(freq, nextTime);
            
            padGain.gain.setValueAtTime(0, nextTime);
            padGain.gain.linearRampToValueAtTime(0.12, nextTime + 0.5);
            padGain.gain.exponentialRampToValueAtTime(0.001, nextTime + 1.9);
            
            // Low-pass filter for warmer sound
            const filter = ctx.createBiquadFilter();
            filter.type = "lowpass";
            filter.frequency.setValueAtTime(500, nextTime);

            padOsc.connect(padGain);
            padGain.connect(filter);
            filter.connect(mainGain);
            
            padOsc.start(nextTime);
            padOsc.stop(nextTime + 2.0);
          });
        }

        step = (step + 1) % 16;
      };

      // Trigger first beat
      runScheduler();

      // Trigger every 500ms (120 BPM on 8th notes, or 60 BPM quarter notes)
      schedulerIntervalRef.current = setInterval(runScheduler, 500);
      setIsPlaying(true);
    } catch (e) {
      console.error("Web Audio API not supported or blocked", e);
    }
  };

  const stopSynthesizer = () => {
    if (schedulerIntervalRef.current) {
      clearInterval(schedulerIntervalRef.current);
      schedulerIntervalRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopSynthesizer();
      handleInteract("beep");
    } else {
      startSynthesizer();
      setTimeout(() => {
        if (window.playConfirm) window.playConfirm();
      }, 100);
    }
  };

  const adjustVolume = (direction) => {
    let newVolume = volume;
    if (direction === "up") {
      newVolume = Math.min(volume + 0.05, 0.5);
    } else {
      newVolume = Math.max(volume - 0.05, 0.0);
    }
    setVolume(newVolume);
    if (mainGainRef.current && audioCtxRef.current) {
      mainGainRef.current.gain.setValueAtTime(newVolume, audioCtxRef.current.currentTime);
    }
    if (window.playBeep) window.playBeep(440, 0.05, "sine");
  };

  if (!isClient) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[90] bg-surface-container-lowest border-2 border-pixel-silver p-4 shadow-[0_0_15px_rgba(0,245,255,0.2)] max-w-[220px] font-label-caps text-label-caps text-pixel-silver">
      <div className="flex justify-between items-center border-b border-outline-variant pb-2 mb-2">
        <span className="text-electric-cyan flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px] animate-pulse">
            volume_up
          </span>
          AUDIO_CONSOLE
        </span>
        <span className="text-[10px] text-plasma-purple animate-pulse">
          {isPlaying ? "PLAYING" : "STANDBY"}
        </span>
      </div>

      <div className="text-[10px] truncate mb-2 text-on-surface-variant font-body-md uppercase">
        TRACK: {isPlaying ? "SYNTH_AMB_01.SYS" : "NONE.SYS"}
      </div>

      {/* Retro sound visualizer simulation */}
      <div className="flex gap-[3px] items-end h-6 bg-surface-navy px-2 border border-outline-variant mb-3">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`w-full bg-electric-cyan transition-all duration-300`}
            style={{
              height: isPlaying 
                ? `${Math.floor(Math.random() * 85) + 15}%` 
                : "10%",
              animation: isPlaying 
                ? `pulse 1s infinite alternate ${i * 0.08}s` 
                : "none"
            }}
          />
        ))}
      </div>

      <div className="flex gap-2 justify-between">
        <button
          onClick={togglePlayback}
          className={`flex-1 border py-1 font-headline-sm text-[10px] flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer ${
            isPlaying
              ? "border-cyber-pink text-cyber-pink hover:bg-cyber-pink/10"
              : "border-electric-cyan text-electric-cyan hover:bg-electric-cyan/10"
          }`}
        >
          <span className="material-symbols-outlined text-[12px]">
            {isPlaying ? "pause" : "play_arrow"}
          </span>
          {isPlaying ? "HALT" : "INIT"}
        </button>

        <div className="flex gap-1">
          <button
            onClick={() => adjustVolume("down")}
            className="border border-pixel-silver p-1 flex items-center justify-center hover:bg-pixel-silver/10 active:scale-95 cursor-pointer"
            title="Vol -"
          >
            <span className="material-symbols-outlined text-[12px]">
              volume_down
            </span>
          </button>
          <button
            onClick={() => adjustVolume("up")}
            className="border border-pixel-silver p-1 flex items-center justify-center hover:bg-pixel-silver/10 active:scale-95 cursor-pointer"
            title="Vol +"
          >
            <span className="material-symbols-outlined text-[12px]">
              volume_up
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
