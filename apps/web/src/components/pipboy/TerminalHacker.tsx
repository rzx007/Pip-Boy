"use client";

import { useCallback, useMemo, useState } from "react";

import { playPipSound } from "@/lib/pipboy-sounds";

const WORD_POOL = [
  "OVERRIDE",
  "TERMINAL",
  "MAINFRAME",
  "PROTOCOL",
  "SECURITY",
  "DOWNLOAD",
  "FIREWALL",
  "NETWORK",
  "HARDWARE",
  "SOFTWARE",
  "DATABASE",
  "COMPILER",
  "EXECUTED",
  "DEBUGGER",
  "FUNCTION",
  "VARIABLE",
  "REGISTRY",
  "ARCHIVAL",
  "DISKETTE",
  "FIRMWARE",
];

const WORD_COUNT = 8;
const MAX_ATTEMPTS = 4;

function pickWords(): string[] {
  const shuffled = [...WORD_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, WORD_COUNT);
}

function getSimilarity(a: string, b: string): number {
  let count = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) count++;
  }
  return count;
}

export default function TerminalHacker() {
  const [words, setWords] = useState(() => pickWords());
  const answer = useMemo(() => words[Math.floor(Math.random() * words.length)], [words]);
  const [attempts, setAttempts] = useState<{ word: string; likeness: number }[]>([]);
  const [won, setWon] = useState(false);
  const [locked, setLocked] = useState(false);

  const attemptsLeft = MAX_ATTEMPTS - attempts.length;

  const handleGuess = useCallback(
    (word: string) => {
      if (won || locked) return;

      if (word === answer) {
        setWon(true);
        playPipSound("confirm");
        return;
      }

      const likeness = getSimilarity(word, answer);
      const newAttempts = [...attempts, { word, likeness }];
      setAttempts(newAttempts);
      playPipSound("error");

      if (newAttempts.length >= MAX_ATTEMPTS) {
        setLocked(true);
      }
    },
    [answer, attempts, won, locked],
  );

  const reset = () => {
    const newWords = pickWords();
    setWords(newWords);
    setAttempts([]);
    setWon(false);
    setLocked(false);
    playPipSound("tab");
  };

  const attempted = new Set(attempts.map((a) => a.word));

  return (
    <div className="space-y-4 font-mono">
      <div className="text-xs text-pip-green-dim">
        ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL
        <br />
        ENTER PASSWORD NOW
        <br />
        <br />
        {MAX_ATTEMPTS} ATTEMPT(S) LEFT:{" "}
        {Array.from({ length: MAX_ATTEMPTS }).map((_, i) => (
          <span key={i} className={i < attemptsLeft ? "text-pip-green" : "text-pip-red"}>
            {i < attemptsLeft ? "█" : "░"}
          </span>
        ))}
      </div>

      {/* Word grid */}
      <div className="grid grid-cols-2 gap-2">
        {words.map((word) => {
          const isAttempted = attempted.has(word);
          const isDisabled = won || locked || isAttempted;
          return (
            <button
              key={word}
              disabled={isDisabled}
              onClick={() => handleGuess(word)}
              className={`border px-3 py-2 text-left text-sm transition-colors ${
                isAttempted
                  ? "border-pip-green/10 text-pip-green-dim/40 line-through"
                  : isDisabled
                    ? "border-pip-green/10 text-pip-green-dim/40"
                    : "border-pip-green/30 text-pip-green hover:bg-pip-green/10 hover:shadow-[0_0_8px_rgba(24,255,98,0.2)]"
              }`}
            >
              &gt; {word}
            </button>
          );
        })}
      </div>

      {/* Attempt log */}
      {attempts.length > 0 && (
        <div className="space-y-1 text-xs">
          {attempts.map((a, i) => (
            <div key={i}>
              <span className="text-pip-green-dim">&gt; {a.word}</span>
              <span className="text-pip-red"> - Entry denied. Likeness={a.likeness}</span>
            </div>
          ))}
        </div>
      )}

      {/* Win / Lock state */}
      {won && (
        <div className="text-sm font-bold text-pip-green" style={{ textShadow: "0 0 12px rgba(24,255,98,0.6)" }}>
          &gt; ACCESS GRANTED
        </div>
      )}
      {locked && (
        <div className="text-sm font-bold text-pip-red">
          &gt; TERMINAL LOCKED. The password was: {answer}
        </div>
      )}

      {(won || locked) && (
        <button
          onClick={reset}
          className="border border-pip-green/30 px-4 py-2 text-xs text-pip-green transition-colors hover:bg-pip-green/10"
        >
          RETRY
        </button>
      )}
    </div>
  );
}
