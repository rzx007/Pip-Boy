"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const IDLE_TIMEOUT = 5 * 60 * 1000; // 5 minutes

export default function BurnInSaver() {
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(() => {
    if (active) setActive(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setActive(true), IDLE_TIMEOUT);
  }, [active]);

  useEffect(() => {
    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];
    events.forEach((e) => window.addEventListener(e, resetTimer));
    resetTimer(); // Start initial timer

    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [resetTimer]);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-100 cursor-none"
      onClick={() => setActive(false)}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Slowly moving amber gradient */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 300px 300px at var(--x, 50%) var(--y, 50%), rgba(255,182,66,0.3), transparent 70%)",
          animation: "burnin-drift 20s ease-in-out infinite alternate",
        }}
      />

      {/* Pip-Boy screensaver text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <p
            className="text-sm tracking-[0.3em] text-pip-amber/40"
            style={{ textShadow: "0 0 12px rgba(255,182,66,0.3)" }}
          >
            SCREEN SAVER ACTIVE
          </p>
          <p className="mt-2 text-xs text-pip-green-dim/30">Touch to resume</p>
        </div>
      </div>
    </div>
  );
}
