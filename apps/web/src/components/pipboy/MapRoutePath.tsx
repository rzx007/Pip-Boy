"use client";

import type { Route } from "@/lib/map-data";
import { getRouteColor } from "@/lib/map-data";

interface MapRoutePathProps {
  route: Route;
  selected?: boolean;
}

export default function MapRoutePath({ route, selected }: MapRoutePathProps) {
  const pathColor = getRouteColor(route.difficulty);
  const pathId = `path-${route.id}`;

  // 生成路径数据（从 waypoints 生成）
  const pathData = route.waypoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x * 10} ${p.y * 10}`)
    .join(" ");

  const strokeWidth = selected ? 4 : 2;
  const animationDuration = route.estimatedTime * 2; // 秒

  return (
    <g opacity={selected ? 1 : 0.5}>
      <defs>
        {/* 荧光滤镜 */}
        <filter id={`glow-${pathId}`}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 路径线 */}
      <path
        id={pathId}
        d={pathData}
        fill="none"
        stroke={pathColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          animation: selected
            ? `draw 2s linear forwards`
            : "none",
          filter: selected ? `url(#glow-${pathId})` : "none",
          strokeDasharray: "1000",
          strokeDashoffset: selected ? "1000" : "0",
        }}
      />

      {/* 移动光点（循环动画） */}
      {selected && (
        <circle r="4" fill="#18FF62">
          <animateMotion
            dur={`${animationDuration}s`}
            repeatCount="indefinite"
            calcMode="linear"
          >
            <mpath href={`#${pathId}`} />
          </animateMotion>
        </circle>
      )}
    </g>
  );
}