"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import PipButton from "./PipButton";

export interface DefaultTrack {
  url: string;
  name: string;
}

interface RadioPlayerProps {
  defaultTracks?: DefaultTrack[];
}

export default function RadioPlayer({ defaultTracks = [] }: RadioPlayerProps) {
  const firstDefault = defaultTracks[0];
  const [audioUrl, setAudioUrl] = useState<string | null>(firstDefault?.url ?? null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fileName, setFileName] = useState(firstDefault?.name ?? "");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const setupAudio = useCallback(() => {
    if (!audioRef.current || sourceRef.current) return;

    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;

    const source = ctx.createMediaElementSource(audioRef.current);
    source.connect(analyser);
    analyser.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    sourceRef.current = source;
  }, []);

  const drawSpectrum = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / bufferLength;
      const gap = 2;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        const x = i * barWidth;
        const y = canvas.height - barHeight;

        // Green bar with glow
        ctx.fillStyle = `rgba(24, 255, 98, ${0.4 + (dataArray[i] / 255) * 0.6})`;
        ctx.shadowColor = "rgba(24, 255, 98, 0.5)";
        ctx.shadowBlur = 4;
        ctx.fillRect(x + gap / 2, y, barWidth - gap, barHeight);
      }

      ctx.shadowBlur = 0;
    };

    draw();
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Cleanup old (only blob URLs from file input)
    if (audioUrl?.startsWith("blob:")) URL.revokeObjectURL(audioUrl);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    setFileName(file.name);
    setIsPlaying(false);
  };

  const togglePlay = async () => {
    if (!audioRef.current) return;

    setupAudio();

    if (audioCtxRef.current?.state === "suspended") {
      await audioCtxRef.current.resume();
    }

    if (isPlaying) {
      audioRef.current.pause();
      cancelAnimationFrame(rafRef.current);
    } else {
      await audioRef.current.play();
      drawSpectrum();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (audioUrl?.startsWith("blob:")) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <div className="space-y-4">
      {/* Spectrum visualizer */}
      <div className="relative border border-pip-green/20 bg-pip-bg p-2">
        <canvas
          ref={canvasRef}
          width={600}
          height={120}
          className="h-[120px] w-full"
        />
        {!audioUrl && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xs text-pip-green-dim">No signal</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <label className="cursor-pointer border border-pip-green/30 px-3 py-2 text-xs text-pip-green transition-colors hover:bg-pip-green/10">
          SELECT FILE
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>

        {audioUrl && (
          <PipButton onClick={togglePlay}>{isPlaying ? "PAUSE" : "PLAY"}</PipButton>
        )}

        {fileName && (
          <span className="text-xs text-pip-green-dim">
            Now {isPlaying ? "playing" : "loaded"}: {fileName}
          </span>
        )}
      </div>

      {/* Hidden audio element */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={() => {
            setIsPlaying(false);
            cancelAnimationFrame(rafRef.current);
          }}
        />
      )}
    </div>
  );
}
