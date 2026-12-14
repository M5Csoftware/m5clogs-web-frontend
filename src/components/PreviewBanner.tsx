"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export function PreviewBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  if (pathname.startsWith("/admin") || !visible) return null;

  return (
    <div className="preview" role="note">
      Preview build. Items <span className="confirm">highlighted</span> need M5C
      Logs to confirm, such as contact details, brands and capabilities.
      Product images are illustrations; forms aren&apos;t connected yet.
      <button
        type="button"
        aria-label="Hide note"
        onClick={() => setVisible(false)}
      >
        ×
      </button>
    </div>
  );
}
