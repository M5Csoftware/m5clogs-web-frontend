"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONFIG, getWhatsAppHref, trackEvent } from "@/lib/config";
import { Icon } from "./Icons";

export function MobileBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const waHref = getWhatsAppHref();
  return (
    <div className="mbar">
      <Link className="btn btn-p" href="/partnerships?go=form">
        Business enquiry
      </Link>
      {CONFIG.whatsapp ? (
        <a
          className="btn btn-o"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { page: "mobile-bar" })}
        >
          <Icon name="wa" /> WhatsApp
        </a>
      ) : (
        <Link
          className="btn btn-o"
          href={waHref}
          onClick={() => trackEvent("whatsapp_click", { page: "mobile-bar" })}
        >
          <Icon name="wa" /> WhatsApp
        </Link>
      )}
    </div>
  );
}
