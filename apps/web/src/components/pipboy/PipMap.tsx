"use client";

import { useRef, useState, useEffect } from "react";
import Panzoom from "@panzoom/panzoom";

import PipButton from "@/components/pipboy/PipButton";
import MapLocationMarker from "@/components/pipboy/MapLocationMarker";
import MapRoutePath from "@/components/pipboy/MapRoutePath";
import MapTargetMarker from "@/components/pipboy/MapTargetMarker";
import { LOCATIONS, ROUTES, type Location } from "@/lib/map-data";
import { playPipSound } from "@/lib/pipboy-sounds";

interface PipMapProps {
  onLocationClick?: (location: Location) => void;
}

export default function PipMap({ onLocationClick }: PipMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const panzoomRef = useRef<any>(null);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // 初始化 panzoom
    const pz = Panzoom(svgRef.current, {
      minScale: 0.5,
      maxScale: 3,
    });

    panzoomRef.current = pz;

    // 清理函数
    return () => {
      pz.destroy();
    };
  }, []);

  const handleZoomIn = () => {
    panzoomRef.current?.zoomIn();
    playPipSound("click");
  };

  const handleZoomOut = () => {
    panzoomRef.current?.zoomOut();
    playPipSound("click");
  };

  const handleReset = () => {
    panzoomRef.current?.reset();
    playPipSound("tab");
  };

  const handleRouteSelect = (routeId: string) => {
    setSelectedRouteId(routeId === selectedRouteId ? null : routeId);
    playPipSound("click");
  };

  return (
    <div className="relative h-full bg-pip-bg overflow-hidden">
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 900 700"
        preserveAspectRatio="xMidYMid meet"
        style={{ touchAction: "none" }}
      >

        {/* 网格背景 */}
        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path
            d="M 50 0 L 0 0 0 50"
            fill="none"
            stroke="rgba(24, 255, 98, 0.1)"
            strokeWidth="0.5"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* 地形轮廓（简化） */}
        <path
          d="M 100 500 Q 200 450 300 480 T 500 450 T 700 480 T 850 420"
          fill="none"
          stroke="rgba(13, 107, 47, 0.3)"
          strokeWidth="2"
        />

        {/* 路线 */}
        {ROUTES.map((route) => (
          <MapRoutePath
            key={route.id}
            route={route}
            selected={selectedRouteId === route.id}
          />
        ))}

        {/* 地点标记 */}
        {LOCATIONS.map((loc) =>
          loc.isTarget ? (
            <MapTargetMarker
              key={loc.id}
              location={loc}
              onClick={() => onLocationClick?.(loc)}
            />
          ) : (
            <MapLocationMarker
              key={loc.id}
              location={loc}
              onClick={onLocationClick}
            />
          ),
        )}
      </svg>

      {/* 自定义缩放按钮 */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 pointer-events-auto">
        <PipButton onClick={handleZoomIn}>+</PipButton>
        <PipButton onClick={handleZoomOut}>-</PipButton>
        <PipButton variant="outline" onClick={handleReset}>
          RESET
        </PipButton>
      </div>

      {/* 路线选择按钮组 */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-auto">
        {ROUTES.map((route) => (
          <PipButton
            key={route.id}
            variant={selectedRouteId === route.id ? "default" : "outline"}
            onClick={() => handleRouteSelect(route.id)}
            className="text-[10px] px-2 py-1"
          >
            {route.name}
          </PipButton>
        ))}
      </div>
    </div>
  );
}