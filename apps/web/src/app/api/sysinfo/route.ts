import { NextResponse } from "next/server";
import si from "systeminformation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [cpuLoad, mem, battery, osInfo, time] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.battery(),
      si.osInfo(),
      si.time(),
    ]);

    return NextResponse.json({
      cpu: {
        load: Math.round(cpuLoad.currentLoad),
        cores: cpuLoad.cpus.map((c) => Math.round(c.load)),
      },
      memory: {
        total: mem.total,
        used: mem.used,
        free: mem.free,
        percent: Math.round((mem.used / mem.total) * 100),
      },
      battery: {
        hasBattery: battery.hasBattery,
        percent: battery.percent,
        isCharging: battery.isCharging,
        acConnected: battery.acConnected,
      },
      os: {
        platform: osInfo.platform,
        distro: osInfo.distro,
        hostname: osInfo.hostname,
      },
      uptime: time.uptime,
    });
  } catch (error) {
    console.error("sysinfo error:", error);
    return NextResponse.json({ error: "Failed to retrieve system info" }, { status: 500 });
  }
}
