"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const TAB_ORDER = ["/stat", "/inv", "/data", "/map", "/radio"];

function getTabIndex(pathname: string): number {
  return TAB_ORDER.findIndex((p) => pathname.startsWith(p));
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevIndex = useRef(getTabIndex(pathname));
  const currentIndex = getTabIndex(pathname);

  // Determine slide direction based on tab order
  const direction = currentIndex >= prevIndex.current ? 1 : -1;
  prevIndex.current = currentIndex;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ x: direction * 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: direction * -60, opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
