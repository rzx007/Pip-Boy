"use client";

import { useEffect, useState } from "react";

const BOOT_LINES = [
  "ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL",
  "ENTER PASSWORD NOW",
  "",
  ">>> Pip-Boy 3000 Mark IV Personal Information Processor <<<",
  "",
  "INITIALIZING BOOT SEQUENCE...",
  "[ OK ] Vault-Tec Certified BIOS v7.2.1",
  "[ OK ] Memory Check: 640K OK",
  "[ OK ] Loading PipOS v3.0.0...",
  "[ OK ] Display adapter: CRT Terminal (green phosphor)",
  "[ OK ] Network interface: INITIALIZED",
  "[ OK ] Audio subsystem: READY",
  "[ OK ] Geiger counter: CALIBRATED",
  "[ OK ] Radio receiver: TUNED",
  "",
  "ALL SYSTEMS NOMINAL",
  "",
  "WELCOME, VAULT DWELLER.",
  "LOADING PERSONAL INTERFACE...",
];

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleLines < BOOT_LINES.length) {
      const delay = BOOT_LINES[visibleLines] === "" ? 100 : 80 + Math.random() * 120;
      const timer = setTimeout(() => setVisibleLines((v) => v + 1), delay);
      return () => clearTimeout(timer);
    } else {
      // All lines shown, wait a moment then fade out
      const timer = setTimeout(() => setDone(true), 800);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  useEffect(() => {
    if (done) {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [done, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center bg-[#001000] p-8 transition-opacity duration-500 ${done ? "opacity-0" : "opacity-100"}`}
    >
      <div className="w-full max-w-2xl space-y-0 font-mono text-sm text-pip-green">
        {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
          <div
            key={i}
            className={`${line.startsWith(">>>") ? "my-2 text-center font-bold" : ""} ${line === "ALL SYSTEMS NOMINAL" ? "font-bold text-pip-green" : ""} ${line === "WELCOME, VAULT DWELLER." ? "mt-2 font-bold text-pip-amber" : ""}`}
            style={{ textShadow: "0 0 8px rgba(24, 255, 98, 0.6)" }}
          >
            {line || "\u00A0"}
          </div>
        ))}
        {visibleLines < BOOT_LINES.length && (
          <span className="animate-pulse text-pip-green">_</span>
        )}
      </div>
    </div>
  );
}
