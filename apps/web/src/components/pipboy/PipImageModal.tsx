"use client";

import { motion, AnimatePresence } from "motion/react";

import CrtScreen from "./CrtScreen";
import PipButton from "./PipButton";
import { playPipSound } from "@/lib/pipboy-sounds";

interface PipImageModalProps {
  imageUrl: string;
  title: string;
  description?: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function PipImageModal({
  imageUrl,
  title,
  description,
  isOpen,
  onClose,
}: PipImageModalProps) {
  const handleClickOutside = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
      playPipSound("click");
    }
  };

  const handleBackdropClick = () => {
    onClose();
    playPipSound("click");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 pt-20"
          onClick={handleBackdropClick}
        >
          <CrtScreen >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto max-w-[40vw] w-[95%] border-2 border-pip-green/50 bg-pip-bg p-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 标题 */}
              <div className="mb-4 border-b border-pip-green/30 pb-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-pip-green">
                    &gt; {title}
                  </h2>
                  <span className="text-pip-green-dim animate-pulse">
                    [VIEWING MODE]
                  </span>
                </div>
              </div>

              {/* 图片 */}
              <div className="mb-4 flex items-center justify-center bg-pip-green/5 p-6">
                <img
                  src={imageUrl}
                  alt={title}
                  className="max-h-[320px] w-auto object-contain"
                  style={{
                    filter: "drop-shadow(0 0 15px rgba(24,255,98,0.4))",
                    imageRendering: "pixelated",
                    border: "3px solid rgba(24,255,98,0.4)",
                    boxShadow: "0 0 25px rgba(24,255,98,0.3)",
                    filter: "sepia(1) saturate(5) hue-rotate(80deg) brightness(0.9)",
                  }}
                />
              </div>

              {/* 描述 */}
              {description && (
                <div className="mb-4 font-mono text-xs text-pip-green/90 leading-relaxed border border-pip-green/20 p-4 bg-pip-green/5">
                  {description}
                </div>
              )}

              {/* 信息 */}
              <div className="mb-4 space-y-1 font-mono text-xs">
                <div className="flex justify-between border-b border-pip-green/10 pb-1">
                  <span className="text-pip-green-dim">&gt; LOCATION:</span>
                  <span className="text-pip-green">NEW VEGAS</span>
                </div>
                <div className="flex justify-between border-b border-pip-green/10 pb-1">
                  <span className="text-pip-green-dim">&gt; TYPE:</span>
                  <span className="text-pip-green">CITY</span>
                </div>
                <div className="flex justify-between border-b border-pip-green/10 pb-1">
                  <span className="text-pip-green-dim">&gt; FACTION:</span>
                  <span className="text-pip-green">MR. HOUSE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-pip-green-dim">&gt; STATUS:</span>
                  <span className="text-pip-green animate-pulse">OPERATIONAL</span>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="text-center">
                <PipButton
                  onClick={() => {
                    onClose();
                    playPipSound("click");
                  }}
                  className="w-full"
                >
                  &lt; RETURN TO MAP
                </PipButton>
              </div>
            </motion.div>
          </CrtScreen>
        </motion.div>
      )}
    </AnimatePresence>
  );
}