"use client";

import { useState } from "react";

import PipButton from "@/components/pipboy/PipButton";
import TerminalChat from "@/components/pipboy/TerminalChat";
import TerminalHacker from "@/components/pipboy/TerminalHacker";

export default function DataPage() {
  const [view, setView] = useState<"logs" | "hacker" | "ai">("ai");

  const logs = [
    { time: "14:32:01", msg: "System boot sequence complete." },
    { time: "14:32:05", msg: "Network interface initialized." },
    { time: "14:32:08", msg: "Vault-Tec RSS feed connected." },
    { time: "14:32:12", msg: "Terminal ready for input." },
    { time: "14:32:15", msg: "All modules operational." },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-wider text-pip-green">DATA</h1>

      <div className="flex flex-wrap gap-2">
        <PipButton
          variant={view === "ai" ? "default" : "outline"}
          onClick={() => setView("ai")}
        >
          AI Assistant
        </PipButton>

        <PipButton
          variant={view === "hacker" ? "default" : "outline"}
          onClick={() => setView("hacker")}
        >
          Terminal Hacker
        </PipButton>
        <PipButton
          variant={view === "logs" ? "default" : "outline"}
          onClick={() => setView("logs")}
        >
          System Logs
        </PipButton>
      </div>

      {view === "logs" && (
        <div className="border border-pip-green/20 p-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            System Logs
          </h2>
          <div className="space-y-1 font-mono text-xs">
            {logs.map((log) => (
              <div key={log.time} className="flex gap-3">
                <span className="text-pip-green-dim">[{log.time}]</span>
                <span className="text-pip-green">{log.msg}</span>
              </div>
            ))}
            <div className="mt-2 animate-pulse text-pip-green">
              <span className="text-pip-green-dim">[--:--:--]</span> &gt;_
            </div>
          </div>
        </div>
      )}

      {view === "hacker" && (
        <div className="border border-pip-green/20 p-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            Terminal Hacking Protocol
          </h2>
          <TerminalHacker />
        </div>
      )}

      {view === "ai" && <TerminalChat />}
    </div>
  );
}
