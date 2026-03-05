import { TokenClaims } from "@/lib/types";

function decodeBase64Url(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  const padded = pad ? base64 + "=".repeat(4 - pad) : base64;

  if (typeof window === "undefined") {
    return "";
  }

  return window.atob(padded);
}

export function parseJwt(token: string): TokenClaims | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) {
      return null;
    }

    const decoded = decodeBase64Url(payload);
    if (!decoded) {
      return null;
    }

    const claims = JSON.parse(decoded) as TokenClaims;
    return claims;
  } catch {
    return null;
  }
}
