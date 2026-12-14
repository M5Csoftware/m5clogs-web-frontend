import { NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/adminAuth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const backendRes = await fetch(`${getBackendUrl()}/api/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach backend server." },
      { status: 502 }
    );
  }
}
