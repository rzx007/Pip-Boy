"use client";

import { motion } from "motion/react";

import type { Location } from "@/lib/map-data";
import { playPipSound } from "@/lib/pipboy-sounds";

interface MapTargetMarkerProps {
  location: Location;
  onClick?: () => void;
}

export default function MapTargetMarker({ location, onClick }: MapTargetMarkerProps) {
  const { coordinates } = location;
  const { x, y } = coordinates;

  const handleClick = () => {
    onClick?.();
    playPipSound("click");
  };

  return (
    <g
      transform={`translate(${x * 10}, ${y * 10})`}
      className="cursor-pointer"
      onClick={handleClick}
    >
      <motion.g
        animate={{
          scale: [1, 1.1, 1],
          opacity: [1, 0.8, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* 外层光晕 */}
        <circle r="25" fill="none" stroke="#FFB642" strokeWidth="1" opacity="0.3" />
        <circle r="18" fill="none" stroke="#FFB642" strokeWidth="2" opacity="0.5" />

        {/* 中心点 */}
        <circle r="10" fill="#FFB642" />

        {/* 文本标签 */}
        <text
          y="30"
          fill="#FFB642"
          className="text-[11px] font-bold"
          style={{ textShadow: "0 0 6px rgba(255,182,66,0.6)" }}
        >
          NEW VEGAS
        </text>
        <text
          y="42"
          fill="#FFB642"
          className="text-[10px]"
          style={{ textShadow: "0 0 4px rgba(255,182,66,0.4)" }}
        >
          [TARGET]
        </text>
      </motion.g>
    </g>
  );
}