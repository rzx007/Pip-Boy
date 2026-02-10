"use client";

import { useCallback, useEffect, useState } from "react";

import PipProgressBar from "@/components/pipboy/PipProgressBar";

interface SysInfo {
  cpu: { load: number; cores: number[] };
  memory: { total: number; used: number; free: number; percent: number };
  battery: { hasBattery: boolean; percent: number; isCharging: boolean; acConnected: boolean };
  os: { platform: string; distro: string; hostname: string };
  uptime: number;
}

function formatBytes(bytes: number): string {
  const gb = bytes / (1024 * 1024 * 1024);
  return `${gb.toFixed(1)} GB`;
}

function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
}

export default function StatPage() {
  const [data, setData] = useState<SysInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/api/sysinfo");
      if (!res.ok) throw new Error("API error");
      setData(await res.json());
      setError(null);
    } catch {
      setError("Failed to connect to system diagnostics.");
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  if (error) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold tracking-wider text-pip-green">STATUS</h1>
        <p className="text-xs text-pip-red">&gt; ERROR: {error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold tracking-wider text-pip-green">STATUS</h1>
        <p className="animate-pulse text-xs text-pip-green-dim">&gt; Loading system diagnostics...</p>
      </div>
    );
  }

  const batteryText = data.battery.hasBattery
    ? `${data.battery.percent}%${data.battery.isCharging ? " - Charging" : ""}${data.battery.acConnected ? " - AC" : ""}`
    : "No battery - AC Power";

  const batteryValue = data.battery.hasBattery ? data.battery.percent : 100;

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-wider text-pip-green">STATUS</h1>
        <span className="text-xs text-pip-green-dim">
          {data.os.hostname} | {data.os.distro} | UP {formatUptime(data.uptime)}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Health / Battery */}
        <div className="space-y-3 border border-pip-green/20 p-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            Health (Battery)
          </h2>
          <PipProgressBar
            value={batteryValue}
            valueText={batteryText}
            color={batteryValue < 20 ? "red" : batteryValue < 50 ? "amber" : "green"}
          />
        </div>

        {/* CPU Load */}
        <div className="space-y-3 border border-pip-green/20 p-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            CPU Load
          </h2>
          <PipProgressBar
            value={data.cpu.load}
            valueText={`${data.cpu.load}%`}
            color={data.cpu.load > 80 ? "red" : data.cpu.load > 50 ? "amber" : "green"}
            glowThreshold={80}
          />
          {/* Per-core bars */}
          <div className="mt-2 space-y-1">
            {data.cpu.cores.map((core, i) => (
              <PipProgressBar
                key={i}
                value={core}
                label={`C${i}`}
                valueText={`${core}%`}
                color={core > 80 ? "red" : "green"}
              />
            ))}
          </div>
        </div>

        {/* Memory */}
        <div className="space-y-3 border border-pip-green/20 p-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            Memory
          </h2>
          <PipProgressBar
            value={data.memory.percent}
            valueText={`${formatBytes(data.memory.used)} / ${formatBytes(data.memory.total)}`}
            color={data.memory.percent > 85 ? "red" : data.memory.percent > 60 ? "amber" : "green"}
            glowThreshold={85}
          />
        </div>

        {/* System Info */}
        <div className="space-y-2 border border-pip-green/20 p-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-pip-green-dim">
            System
          </h2>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-pip-green-dim">OS</span>
              <span className="text-pip-green">{data.os.distro}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pip-green-dim">Host</span>
              <span className="text-pip-green">{data.os.hostname}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pip-green-dim">Platform</span>
              <span className="text-pip-green">{data.os.platform}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pip-green-dim">Uptime</span>
              <span className="text-pip-green">{formatUptime(data.uptime)}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-pip-green-dim italic">
        &gt; Live system diagnostics. Refreshing every 5 seconds.
      </p>
    </div>
  );
}
