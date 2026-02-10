import type { ReactNode } from "react";

import styles from "@/styles/crt.module.css";

interface CrtScreenProps {
  children: ReactNode;
  className?: string;
}

export default function CrtScreen({ children, className }: CrtScreenProps) {
  return (
    <div className={styles.container}>
      {/* Overlay layers */}
      <div className={styles.scanlines} />
      <div className={styles.vignette} />

      {/* Content layer */}
      <div className={`${styles.content} ${styles.flicker} ${styles.glowText}`}>
        {children}
      </div>

      {/* Bottom CRT decoration */}
      <div className={styles.bottomLine} />
    </div>
  );
}
