"use client";

export default function RobCoLogo() {
  return (
    <div className="mb-6 text-center">
      <pre className="mb-2 font-mono text-[10px] leading-tight text-pip-green" style={{ textShadow: "0 0 8px rgba(24,255,98,0.4)" }}>
{`
 ███████╗██╗    ██╗    ██╗   ██╗███╗   ███╗
 ██╔════╝██║    ██║    ██║   ██║████╗ ████║
 █████╗  ██║ █╗ ██║    ██║   ██║██╔████╔██║
 ██╔══╝  ██║███╗██║    ██║   ██║██║╚██╔╝██║
 ██║     ╚███╔███╔╝    ╚██████╔╝██║ ╚═╝ ██║
 ╚═╝      ╚══╝╚══╝      ╚═════╝ ╚═╝     ╚═╝`}
      </pre>
      <div className="border border-pip-green/30 bg-pip-green/5 px-4 py-2 font-mono text-xs">
        <div className="text-pip-green-dim">INDUSTRIES (TM)</div>
        <div className="text-pip-green/70">EST. 2077 // SECURE TERMINAL</div>
      </div>
    </div>
  );
}