"use client";

import { useCallback, useState } from "react";

import AuthProvider from "@/components/pipboy/AuthProvider";
import BootSequence from "@/components/pipboy/BootSequence";
import BurnInSaver from "@/components/pipboy/BurnInSaver";
import PipBoyLayout from "@/components/pipboy/PipBoyLayout";

export default function PipBoyGroupLayout({ children }: { children: React.ReactNode }) {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <AuthProvider>
      {!booted && <BootSequence onComplete={handleBootComplete} />}
      <PipBoyLayout>{children}</PipBoyLayout>
      <BurnInSaver />
    </AuthProvider>
  );
}
