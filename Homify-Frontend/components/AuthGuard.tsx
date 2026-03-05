"use client";

import { getClaims, getLandingPath } from "@/lib/auth";
import { Role } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface AuthGuardProps {
  allowedRoles?: Role[];
  children: React.ReactNode;
}

export default function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const claims = getClaims();

    if (!claims) {
      router.replace("/login");
      return;
    }

    if (allowedRoles && !allowedRoles.includes(claims.role)) {
      router.replace(getLandingPath(claims.role));
      return;
    }

    setReady(true);
  }, [allowedRoles, router]);

  if (!ready) {
    return <div className="auth-container">Loading...</div>;
  }

  return <>{children}</>;
}
