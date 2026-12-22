import { NextResponse } from "next/server";
import { getAdminToken, getBackendUrl } from "@/lib/adminAuth";

export async function POST(req: Request) {
  const token = await getAdminToken();
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const backendRes = await fetch(`${getBackendUrl()}/api/admin/change-password`, {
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
      { error: "Unable to reach backend server." },
      { status: 502 }
    );
  }
}
