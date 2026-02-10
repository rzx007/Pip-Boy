import type { ReactNode } from "react";

import CrtScreen from "@/components/pipboy/CrtScreen";
import BurnInSaver from "@/components/pipboy/BurnInSaver";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <CrtScreen>
      {children}
      <BurnInSaver />
    </CrtScreen>
  );
}