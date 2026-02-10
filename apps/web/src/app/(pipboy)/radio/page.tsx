"use client";

import RadioPlayer from "@/components/pipboy/RadioPlayer";

const STATIONS = [
  { name: "Diamond City Radio", freq: "103.5 MHz", signal: "████████░░" },
  { name: "Classical Radio", freq: "91.3 MHz", signal: "██████░░░░" },
  { name: "Galaxy News Radio", freq: "107.9 MHz", signal: "███████░░░" },
  { name: "Enclave Radio", freq: "88.1 MHz", signal: "████░░░░░░" },
];

const DEFAULT_TRACKS = [
  { url: "/radio/The End of the World - Skeeter Davis.mp3", name: "The End of the World - Skeeter Davis" },
];

export default function RadioPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-wider text-pip-green">RADIO</h1>

      {/* Audio player with spectrum */}
      <RadioPlayer defaultTracks={DEFAULT_TRACKS} />

      {/* Station list (decorative) */}
      <div className="border border-pip-green/20">
        <div className="border-b border-pip-green/20 bg-pip-green/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-pip-green-dim">
          Known Frequencies
        </div>
        {STATIONS.map((station) => (
          <div
            key={station.name}
            className="flex cursor-pointer items-center border-b border-pip-green/10 px-4 py-3 transition-colors hover:bg-pip-green/10"
          >
            <div className="flex-1">
              <p className="text-sm font-bold text-pip-green">{station.name}</p>
              <p className="text-xs text-pip-green-dim">{station.freq}</p>
            </div>
            <span className="font-mono text-xs text-pip-green">{station.signal}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-pip-green-dim italic">
        &gt; Select a local audio file to play through the Pip-Boy spectrum analyzer.
      </p>
    </div>
  );
}
