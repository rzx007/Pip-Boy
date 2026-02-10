"use client";

import { useState } from "react";

import PipButton from "@/components/pipboy/PipButton";
import { ROUTES, type Route, type Difficulty } from "@/lib/map-data";

export default function MapControls() {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);

  const getDifficultyLevel = (difficulty: Difficulty): number => {
    switch (difficulty) {
      case "easy":
        return 1;
      case "medium":
        return 2;
      case "hard":
        return 3;
      default:
        return 1;
    }
  };

  const getDifficultyColor = (difficulty: Difficulty): string => {
    switch (difficulty) {
      case "easy":
        return "bg-pip-green";
      case "medium":
        return "bg-pip-amber";
      case "hard":
        return "bg-pip-red";
      default:
        return "bg-pip-green";
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xs font-bold uppercase tracking-widest text-pip-green-dim">
        &gt; AVAILABLE ROUTES
      </h2>

      <div className="space-y-2">
        {ROUTES.map((route) => (
          <PipButton
            key={route.id}
            variant={selectedRoute?.id === route.id ? "default" : "outline"}
            onClick={() => {
              setSelectedRoute(route);
            }}
            className="w-full justify-start"
          >
            {route.name}
          </PipButton>
        ))}
      </div>

      {selectedRoute && (
        <div className="border border-pip-green/20 p-3 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-pip-green-dim">DISTANCE:</span>
            <span className="text-pip-green">
              {selectedRoute.distance}km
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-pip-green-dim">EST. TIME:</span>
            <span className="text-pip-green">
              {selectedRoute.estimatedTime}h
            </span>
          </div>
          <div className="flex justify-between text-xs items-center">
            <span className="text-pip-green-dim">DIFFICULTY:</span>
            <div className="flex gap-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 border ${
                    i <= getDifficultyLevel(selectedRoute.difficulty)
                      ? getDifficultyColor(selectedRoute.difficulty)
                      : "border-pip-green/30"
                  }`}
                  style={{
                    opacity:
                      i <= getDifficultyLevel(selectedRoute.difficulty)
                        ? 1
                        : 0.3,
                  }}
                >
                  ◆
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}