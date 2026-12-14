import { cookies } from "next/headers";

export const SESSION_COOKIE = "m5c_admin_jwt";

export function getBackendUrl(): string {
  return (
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"
  ).replace(/\/$/, "");
}

export async function getAdminToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value;
}

export function decodeJwtUsername(token: string | undefined): string | undefined {
  if (!token || !token.includes(".")) return undefined;
  try {
    const payloadPart = token.split(".")[1];
    const parsed = JSON.parse(
      Buffer.from(payloadPart, "base64url").toString("utf8")
    ) as { username?: string; exp?: number };
    if (parsed.exp && Date.now() > parsed.exp * 1000) return undefined;
    return parsed.username;
  } catch {
    return undefined;
  }
}
