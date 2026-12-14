import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  readAdminStore,
  writeAdminStore,
  type SubmissionKind,
} from "@/lib/adminStore";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      type: SubmissionKind | "newsletter";
      name?: string;
      company?: string;
      email: string;
      phone?: string;
      enquiryType?: string;
      businessType?: string;
      city?: string;
      categories?: string[];
      topic?: string;
      product?: string;
      message?: string;
    };

    const email = (body.email || "").trim();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const store = readAdminStore();

    if (body.type === "newsletter") {
      const already = store.subscribers.some(
        (s) => s.email.toLowerCase() === email.toLowerCase()
      );
      if (!already) {
        store.subscribers.unshift({
          id: crypto.randomUUID(),
          email,
          createdAt: new Date().toISOString(),
        });
        writeAdminStore(store);
      }
      return NextResponse.json({ ok: true });
    }

    store.submissions.unshift({
      id: crypto.randomUUID(),
      kind: body.type,
      status: "new",
      createdAt: new Date().toISOString(),
      name: (body.name || "").trim(),
      company: body.company?.trim(),
      email,
      phone: body.phone?.trim(),
      enquiryType: body.enquiryType,
      businessType: body.businessType,
      city: body.city?.trim(),
      categories: body.categories,
      topic: body.topic,
      product: body.product?.trim(),
      message: body.message?.trim(),
      notes: "",
    });
    writeAdminStore(store);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
