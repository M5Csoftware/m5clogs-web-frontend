import { NextResponse } from "next/server";
import { getBackendUrl, SESSION_COOKIE } from "@/lib/adminAuth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      username?: string;
      password?: string;
    };

    const backendRes = await fetch(`${getBackendUrl()}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: (body.username || "").trim(),
        password: body.password || "",
      }),
    });

    const data = (await backendRes.json()) as {
      ok?: boolean;
      username?: string;
      token?: string;
      error?: string;
    };

    if (!backendRes.ok || !data.token) {
      return NextResponse.json(
        { error: data.error || "Invalid username or password." },
        { status: backendRes.status || 401 }
      );
    }

    const res = NextResponse.json({ ok: true, username: data.username });
    res.cookies.set(SESSION_COOKIE, data.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === "production",
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to reach backend server." },
      { status: 502 }
    );
  }
}
