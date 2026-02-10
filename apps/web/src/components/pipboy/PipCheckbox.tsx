"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check as CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface PipCheckboxProps extends CheckboxPrimitive.Root.Props {
  label?: string;
}

export default function PipCheckbox({ label, className, ...props }: PipCheckboxProps) {
  return (
    <label className={cn("flex items-center gap-2 cursor-pointer font-mono text-xs text-pip-green", className)}>
      <CheckboxPrimitive.Root
        className={cn(
          "h-4 w-4 shrink-0 border border-pip-green/30 bg-transparent",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pip-green",
          "data-[checked]:bg-pip-green/20 data-[checked]:border-pip-green",
          "data-[checked]:shadow-[0_0_4px_rgba(24,255,98,0.3)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "transition-all duration-150",
          className,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="grid place-content-center">
          <CheckIcon className="h-3 w-3 text-pip-green" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <span className="hover:text-pip-green-dim">{label}</span>}
    </label>
  );
}