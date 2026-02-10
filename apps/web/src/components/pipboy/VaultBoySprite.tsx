"use client";

import { useEffect, useState } from "react";

type VaultBoyState = "ok" | "foodLow" | "happynessLow";

const SPRITE_MAP: Record<VaultBoyState, string> = {
    ok: "/pipboy/VaultBoy_AnimationsOk.png",
    foodLow: "/pipboy/VaultBoy_AnimationsFoodLow.png",
    happynessLow: "/pipboy/VaultBoy_AnimationsHappynessLow.png",
};

const TOTAL_FRAMES = 8;
const COLS = 4;
const ROWS = 2;
const FRAME_INTERVAL = 250; // ms per frame

interface VaultBoySpriteProps {
    /** Which sprite sheet state to use */
    state?: VaultBoyState;
    /** Whether to animate through frames */
    animate?: boolean;
    /** Fixed frame to show when not animating (0-7) */
    frame?: number;
    /** Container width */
    width?: number | string;
    /** Container height */
    height?: number | string;
    className?: string;
}

export default function VaultBoySprite({
    state = "foodLow",
    animate = true,
    frame: fixedFrame = 0,
    width = '100%',
    height = '100%',
    className,
}: VaultBoySpriteProps) {
    const [currentFrame, setCurrentFrame] = useState(fixedFrame);

    useEffect(() => {
        if (!animate) {
            setCurrentFrame(fixedFrame);
            return;
        }

        const interval = setInterval(() => {
            setCurrentFrame((prev) => (prev + 1) % TOTAL_FRAMES);
        }, FRAME_INTERVAL);

        return () => clearInterval(interval);
    }, [animate, fixedFrame]);

    const col = currentFrame % COLS;
    const row = Math.floor(currentFrame / COLS);

    // For background-position with background-size: 400% 200%
    // percentage positions: col/(cols-1)*100, row/(rows-1)*100
    const xPercent = COLS > 1 ? (col / (COLS - 1)) * 100 : 0;
    const yPercent = ROWS > 1 ? (row / (ROWS - 1)) * 100 : 0;

    return (
        <div
            className={className}
            style={{
                width,
                height,
                backgroundImage: `url(${SPRITE_MAP[state]})`,
                backgroundSize: `${COLS * 142}% ${ROWS * 100}%`,
                backgroundPosition: `${0}% ${0}%`,
                backgroundRepeat: "no-repeat",
                imageRendering: "auto",
                // Green tint filter to match Pip-Boy CRT
                filter: "sepia(1) saturate(5) hue-rotate(80deg) brightness(0.9)",
            }}
        />
    );
}

export type { VaultBoyState };
