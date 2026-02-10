"use client";

import { useState } from "react";

import PipSignInForm from "@/components/pipboy/PipSignInForm";
import PipSignUpForm from "@/components/pipboy/PipSignUpForm";
import RobCoLogo from "@/components/pipboy/RobCoLogo";

export default function LoginPage() {
  const [showSignIn, setShowSignIn] = useState(true);

  return (
    <div className="flex min-h-screen items-center justify-center bg-pip-bg p-4">
      <div className="w-full max-w-2xl space-y-4">
        <RobCoLogo />
        <div className="border border-pip-green/20 bg-pip-green/5 p-6">
          {showSignIn ? (
            <>
              <div className="mb-6 text-center">
                <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-pip-green">
                  &gt; TERMINAL ACCESS REQUEST
                </h2>
              </div>
              <PipSignInForm onSwitchToSignUp={() => setShowSignIn(false)} />
            </>
          ) : (
            <>
              <div className="mb-6 text-center">
                <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-pip-green">
                  &gt; CREATE NEW IDENTITY
                </h2>
              </div>
              <PipSignUpForm onSwitchToSignIn={() => setShowSignIn(true)} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
