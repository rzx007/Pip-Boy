"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { LogOut, User } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { usePipBoySound } from "@/lib/pipboy-sounds";
import { useStatStore } from "@/stores/stat";

import PipButton from "./PipButton";
import CrtScreen from "./CrtScreen";
import PageTransition from "./PageTransition";

const TABS = [
  { path: "/stat", label: "STAT" },
  { path: "/inv", label: "INV" },
  { path: "/data", label: "DATA" },
  { path: "/map", label: "MAP" },
  { path: "/radio", label: "RADIO" },
] as const;

export default function PipBoyLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { play } = usePipBoySound();
  const { level, currentHp, maxHp, currentAp, maxAp } = useStatStore();
  const { data: session } = authClient.useSession();

  const activeIndex = TABS.findIndex((tab) => pathname.startsWith(tab.path));

  const handleSignOut = async () => {
    play("click");
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.replace("/login");
          play("confirm");
        },
      },
    });
  };

  return (
    <CrtScreen>
      <div className="flex h-full flex-col">
        {/* ── Top Tab Navigation ── */}
        <nav className="flex shrink-0 border-b border-pip-green/30">
          {TABS.map((tab, i) => {
            const isActive = i === activeIndex;
            return (
              <Link
                key={tab.path}
                href={tab.path}
                onClick={() => {
                  if (!isActive) play("tab");
                }}
                onMouseEnter={() => play("hover")}
                className={`
                  relative px-6 py-3 text-sm font-bold tracking-widest uppercase
                  transition-all duration-150 select-none
                  ${
                    isActive
                      ? "text-pip-green bg-pip-green/10 border-b-2 border-pip-green"
                      : "text-pip-green-dim hover:text-pip-green hover:bg-pip-green/5"
                  }
                `}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-px h-px bg-pip-green shadow-[0_0_8px_rgba(24,255,98,0.6)]" />
                )}
              </Link>
            );
          })}

          {/* Filler space on the right */}
          <div className="flex-1 border-b border-pip-green/10" />
        </nav>

        {/* ── Content Area ── */}
        <div className="flex-1 overflow-y-auto p-6">
          <PageTransition>{children}</PageTransition>
        </div>

        {/* ── Bottom Status Bar ── */}
        <div className="flex shrink-0 items-center justify-between border-t border-pip-green/20 px-6 py-2 text-xs text-pip-green-dim">
          <div className="flex items-center gap-4">
            <span>HP {currentHp}/{maxHp}</span>
            <span>LEVEL {level}</span>
            <span>AP {currentAp}/{maxAp}</span>
          </div>
          {session && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-pip-green">
                <User size={12} />
                <span className="font-mono uppercase">{session.user.name}</span>
              </div>
              <PipButton
                variant="ghost"
                onClick={handleSignOut}
                className="h-6 px-2 py-1 text-[10px]"
              >
                <LogOut size={10} className="mr-1" />
                LOGOUT
              </PipButton>
            </div>
          )}
        </div>
      </div>
    </CrtScreen>
  );
}
