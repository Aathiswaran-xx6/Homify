"use client";

import { getClaims, getLandingPath } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const claims = getClaims();
    if (!claims) {
      router.replace("/login");
      return;
    }

    router.replace(getLandingPath(claims.role));
  }, [router]);

  return <div className="auth-container">Loading...</div>;
}
