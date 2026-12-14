import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "m5c_admin_session";

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "m5clogs-admin-secret-key-change-me";
}

export function validateCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USER || "admin";
  const expectedPass = process.env.ADMIN_PASSWORD || "admin";
  return username === expectedUser && password === expectedPass;
}

export function createSessionToken(username: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  username?: string;
} {
  if (!token || !token.includes(".")) return { valid: false };
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return { valid: false };

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { u: string; exp: number };
    if (!parsed.exp || Date.now() > parsed.exp) return { valid: false };
    return { valid: true, username: parsed.u };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  username?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const res = verifySessionToken(token);
  return res.valid
    ? { authenticated: true, username: res.username }
    : { authenticated: false };
}
