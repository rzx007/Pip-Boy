"use client";

import { playPipSound } from "@/lib/pipboy-sounds";
import { cn } from "@/lib/utils";

interface PipButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
}

export default function PipButton({
  variant = "default",
  className,
  onClick,
  children,
  ...props
}: PipButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playPipSound("click");
    onClick?.(e);
  };

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-150 select-none",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pip-green",
        "disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && [
          "border border-pip-green bg-pip-green/10 text-pip-green",
          "hover:bg-pip-green/20 hover:shadow-[0_0_12px_rgba(24,255,98,0.3)]",
          "active:bg-pip-green/30",
        ],
        variant === "outline" && [
          "border border-pip-green/40 bg-transparent text-pip-green",
          "hover:border-pip-green hover:bg-pip-green/5 hover:shadow-[0_0_8px_rgba(24,255,98,0.2)]",
          "active:bg-pip-green/10",
        ],
        variant === "ghost" && [
          "border border-transparent bg-transparent text-pip-green-dim",
          "hover:text-pip-green hover:bg-pip-green/5",
          "active:bg-pip-green/10",
        ],
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
