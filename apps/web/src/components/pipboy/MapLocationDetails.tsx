"use client";

import type { Location } from "@/lib/map-data";

interface MapLocationDetailsProps {
  location: Location | null;
}

export default function MapLocationDetails({
  location,
}: MapLocationDetailsProps) {
  if (!location) {
    return (
      <div className="border border-pip-green/20 p-4 text-center">
        <p className="text-xs text-pip-green-dim">
          &gt; SELECT A LOCATION TO VIEW DETAILS
        </p>
      </div>
    );
  }

  const { name, nameCN, type, coordinates, description, isTarget } = location;

  return (
    <div className="border border-pip-green/20 p-4 space-y-3">
      <h3 className="text-sm font-bold uppercase tracking-widest text-pip-green">
        {nameCN}
      </h3>
      <p className="text-xs text-pip-green-dim">{name}</p>

      {isTarget && (
        <div className="text-center py-2">
          <div className="text-xs font-bold text-pip-amber animate-pulse">
            ☢ TARGET LOCATION
          </div>
        </div>
      )}

      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-pip-green-dim">TYPE:</span>
          <span className="text-pip-green uppercase">{type}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-pip-green-dim">COORDINATES:</span>
          <span className="text-pip-green">
            {coordinates.x}, {coordinates.y}
          </span>
        </div>
      </div>

      {description && (
        <div className="border-t border-pip-green/20 pt-2">
          <p className="text-[11px] text-pip-green/90 leading-relaxed">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}