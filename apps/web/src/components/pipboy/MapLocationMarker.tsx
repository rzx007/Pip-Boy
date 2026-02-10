"use client";

import type { Location } from "@/lib/map-data";

interface MapLocationMarkerProps {
  location: Location;
  onClick?: (location: Location) => void;
}

export default function MapLocationMarker({
  location,
  onClick,
}: MapLocationMarkerProps) {
  const { coordinates, name, nameCN } = location;
  const { x, y } = coordinates;

  return (
    <g
      transform={`translate(${x * 10}, ${y * 10})`}
      className="cursor-pointer group"
      onClick={() => onClick?.(location)}
      style={{ textShadow: "0 0 4px rgba(24,255,98,0.4)" }}
    >
      {/* 标记点 */}
      <circle r="6" fill="#18FF62" className="group-hover:fill-white" />
      <circle
        r="8"
        fill="none"
        stroke="#18FF62"
        strokeWidth="1"
        opacity="0.5"
        className="group-hover:opacity-100 group-hover:stroke-white"
      />

      {/* 文本标签 */}
      <text y="20" fill="#18FF62" className="text-[11px] font-bold">
        {nameCN}
      </text>
      <text y="32" fill="#18FF62" className="text-[10px]" opacity="0.8">
        {name}
      </text>
    </g>
  );
}