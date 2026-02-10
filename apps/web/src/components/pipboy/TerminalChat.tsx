"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Streamdown } from "streamdown";

import PipButton from "./PipButton";
import { playPipSound } from "@/lib/pipboy-sounds";

const STORAGE_KEY = "pipboy-terminal-chat";

export default function TerminalChat() {
  const [input, setInput] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/ai",
    }),
  });

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setMessages(parsed);
      } catch (e) {
        console.error("Failed to parse stored messages:", e);
      }
    }
    setIsLoaded(true);
  }, [setMessages]);

  useEffect(() => {
    if (isLoaded) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages, isLoaded]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    sendMessage({ text });
    setInput("");
    playPipSound("click");
  };

  const handleClear = () => {
    setMessages([]);
    sessionStorage.removeItem(STORAGE_KEY);
    playPipSound("tab");
  };

  const getCurrentTime = (): string => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="border border-pip-green/20">
      <div className="border-b border-pip-green/20 bg-pip-green/5 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-pip-green-dim">
              ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL
            </div>
            <div className="text-xs text-pip-green/70">
              AI ASSISTANT V3.0 // READY
            </div>
          </div>
          {messages.length > 0 && (
            <PipButton variant="ghost" onClick={handleClear}>
              <RotateCcw size={12} className="mr-1" />
              CLEAR
            </PipButton>
          )}
        </div>
      </div>

      <div className="max-h-[50VH] overflow-y-auto space-y-2 p-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-xs text-pip-green-dim mb-2">
              ROBCO AI ASSISTANT INITIALIZED
            </div>
            <div className="text-xs text-pip-green/70">
              Enter your query below to begin...
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className="font-mono text-xs">
              <div className="flex gap-3">
                <span className="text-pip-green-dim shrink-0">[{getCurrentTime()}]</span>
                <span className="text-pip-green shrink-0 uppercase">
                  {message.role === "user" ? "USER:" : "AI:"}
                </span>
                <div className="text-pip-green/90 flex-1">
                  {message.parts?.map((part, index) => {
                    if (part.type === "text") {
                      return (
                        <Streamdown
                          key={index}
                          isAnimating={status === "streaming" && message.role === "assistant"}
                        >
                          {part.text}
                        </Streamdown>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-pip-green/20 p-4 bg-pip-green/5">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="font-mono text-xs text-pip-green shrink-0 animate-pulse">
            &gt;_
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter command..."
            className="flex-1 bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
            autoComplete="off"
          />
          <PipButton type="submit" className="h-9 px-3">
            <Play size={12} className="mr-1" />
            SEND
          </PipButton>
        </form>
      </div>
    </div>
  );
}