"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

import { authClient } from "@/lib/auth-client";
import Loader from "@/components/loader";

const PUBLIC_PATHS = ["/login", "/forgot-password", "/reset-password"];

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;

    const isPublicPath = PUBLIC_PATHS.some((path) => pathname.startsWith(path));

    if (!session && !isPublicPath) {
      router.replace("/login");
    } else if (session && isPublicPath) {
      router.replace("/stat");
    }
  }, [session, isPending, pathname, router]);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-pip-bg">
        <Loader />
      </div>
    );
  }

  return <>{children}</>;
}