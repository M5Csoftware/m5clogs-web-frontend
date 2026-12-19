import { NextResponse } from "next/server";
import { getAdminToken, getBackendUrl } from "@/lib/adminAuth";

export async function GET() {
  const token = await getAdminToken();
  if (!token) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const backendRes = await fetch(`${getBackendUrl()}/api/admin/blogs`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to reach backend server." },
      { status: 502 }
    );
  }
}

export async function POST(req: Request) {
  const token = await getAdminToken();
  if (!token) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const backendRes = await fetch(`${getBackendUrl()}/api/admin/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to reach backend server." },
      { status: 502 }
    );
  }
}
