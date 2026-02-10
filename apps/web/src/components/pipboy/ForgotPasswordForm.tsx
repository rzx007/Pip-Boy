"use client";

import PipButton from "./PipButton";
import RobCoLogo from "./RobCoLogo";
import { playPipSound } from "@/lib/pipboy-sounds";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-pip-bg p-4">
      <div className="w-full max-w-2xl space-y-4">
        <RobCoLogo />
        <div className="border border-pip-green/20 bg-pip-green/5 p-6">
          <div className="max-w-md mx-auto text-center space-y-4 py-8">
            <div className="font-mono text-sm font-bold uppercase tracking-widest text-pip-green">
              &gt; RESET ACCESS CODE
            </div>
            <div className="font-mono text-xs text-pip-green-dim space-y-2">
              <p>PASSWORD RESET FUNCTIONALITY IS CURRENTLY UNAVAILABLE.</p>
              <p>PLEASE CONTACT YOUR VAULT ADMINISTRATOR FOR ASSISTANCE.</p>
            </div>
            <div className="pt-6">
              <PipButton
                variant="outline"
                onClick={() => {
                  window.location.href = "/login";
                  playPipSound("tab");
                }}
              >
                &lt; RETURN TO TERMINAL
              </PipButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}