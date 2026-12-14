import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  readAdminStore,
  writeAdminStore,
  type AdminProduct,
  type SiteConfigState,
  type SubmissionStatus,
} from "@/lib/adminStore";
import type { Brand } from "@/lib/config";
import type { Post } from "@/lib/insights";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = readAdminStore();
  return NextResponse.json(store);
}

type PatchAction =
  | {
      action: "update_submission";
      id: string;
      status?: SubmissionStatus;
      notes?: string;
    }
  | { action: "delete_submission"; id: string }
  | { action: "delete_subscriber"; id: string }
  | { action: "update_config"; config: SiteConfigState }
  | { action: "add_brand"; brand: Brand }
  | { action: "delete_brand"; name: string }
  | { action: "save_post"; post: Post }
  | { action: "delete_post"; slug: string }
  | { action: "save_product"; product: AdminProduct }
  | { action: "toggle_product"; id: string }
  | { action: "delete_product"; id: string };

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as PatchAction;
    const store = readAdminStore();

    switch (body.action) {
      case "update_submission": {
        store.submissions = store.submissions.map((s) =>
          s.id === body.id
            ? {
                ...s,
                ...(body.status ? { status: body.status } : {}),
                ...(body.notes !== undefined ? { notes: body.notes } : {}),
              }
            : s
        );
        break;
      }
      case "delete_submission": {
        store.submissions = store.submissions.filter((s) => s.id !== body.id);
        break;
      }
      case "delete_subscriber": {
        store.subscribers = store.subscribers.filter((s) => s.id !== body.id);
        break;
      }
      case "update_config": {
        store.config = body.config;
        break;
      }
      case "add_brand": {
        const exists = store.brands.some(
          (b) => b.name.toLowerCase() === body.brand.name.toLowerCase()
        );
        store.brands = exists
          ? store.brands.map((b) =>
              b.name.toLowerCase() === body.brand.name.toLowerCase()
                ? body.brand
                : b
            )
          : [body.brand, ...store.brands];
        break;
      }
      case "delete_brand": {
        store.brands = store.brands.filter((b) => b.name !== body.name);
        break;
      }
      case "save_post": {
        const idx = store.posts.findIndex((p) => p.slug === body.post.slug);
        if (idx >= 0) {
          store.posts[idx] = body.post;
        } else {
          store.posts = [body.post, ...store.posts];
        }
        store.posts.sort((a, b) => b.date.localeCompare(a.date));
        break;
      }
      case "delete_post": {
        store.posts = store.posts.filter((p) => p.slug !== body.slug);
        break;
      }
      case "save_product": {
        const idx = store.products.findIndex((p) => p.id === body.product.id);
        if (idx >= 0) {
          store.products[idx] = {
            ...body.product,
            updatedAt: new Date().toISOString(),
          };
        } else {
          store.products = [body.product, ...store.products];
        }
        break;
      }
      case "toggle_product": {
        store.products = store.products.map((p) =>
          p.id === body.id
            ? { ...p, enabled: !p.enabled, updatedAt: new Date().toISOString() }
            : p
        );
        break;
      }
      case "delete_product": {
        store.products = store.products.filter((p) => p.id !== body.id);
        break;
      }
      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }

    const updated = writeAdminStore(store);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
