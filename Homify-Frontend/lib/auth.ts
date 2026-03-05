import { getUserById } from "@/lib/api";
import { parseJwt } from "@/lib/jwt";
import { AuthUser, Role } from "@/lib/types";

const TOKEN_KEY = "homify_token";
const USER_KEY = "homify_user";

export function saveToken(token: string) {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem(TOKEN_KEY);
}

export function saveUser(user: AuthUser) {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = localStorage.getItem(USER_KEY);
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    return null;
  }
}

export function logout() {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getClaims() {
  const token = getToken();
  if (!token) {
    return null;
  }

  const claims = parseJwt(token);
  if (!claims?.sub || !claims?.role) {
    return null;
  }

  return {
    id: Number(claims.sub),
    role: claims.role,
  };
}

export function getLandingPath(role: Role) {
  return role === "OWNER" ? "/owner/properties" : "/home";
}

export async function resolveCurrentUser(): Promise<AuthUser | null> {
  const token = getToken();
  const claims = getClaims();

  if (!token || !claims) {
    return null;
  }

  const cachedUser = getStoredUser();
  if (cachedUser && cachedUser.id === claims.id) {
    return cachedUser;
  }

  const freshUser = await getUserById(claims.id, token);
  saveUser(freshUser);
  return freshUser;
}
