import { cn } from "@/lib/utils";

interface PipProgressBarProps {
  /** Value between 0 and 100 */
  value: number;
  /** Optional label shown to the left */
  label?: string;
  /** Optional value text shown to the right */
  valueText?: string;
  /** Color variant */
  color?: "green" | "amber" | "red";
  /** Whether to show a pulsing glow when above threshold */
  glowThreshold?: number;
  className?: string;
}

const COLOR_MAP = {
  green: {
    bar: "bg-pip-green",
    glow: "shadow-[0_0_8px_rgba(24,255,98,0.4)]",
  },
  amber: {
    bar: "bg-pip-amber",
    glow: "shadow-[0_0_8px_rgba(255,182,66,0.4)]",
  },
  red: {
    bar: "bg-pip-red",
    glow: "shadow-[0_0_8px_rgba(255,65,54,0.4)]",
  },
};

export default function PipProgressBar({
  value,
  label,
  valueText,
  color = "green",
  glowThreshold,
  className,
}: PipProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const colors = COLOR_MAP[color];
  const shouldGlow = glowThreshold !== undefined && clamped >= glowThreshold;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {label && (
        <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-pip-green-dim">
          {label}
        </span>
      )}
      <div className="h-4 flex-1 bg-pip-green-dark">
        <div
          className={cn(
            "h-full transition-all duration-500",
            colors.bar,
            shouldGlow && colors.glow,
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {valueText && <span className="shrink-0 text-xs text-pip-green-dim">{valueText}</span>}
    </div>
  );
}
