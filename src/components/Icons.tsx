import type { IconKey } from "@/lib/catalog";
import { BASE_PATH } from "@/lib/config";

interface IconProps {
  name: IconKey;
  width?: number;
  height?: number;
  className?: string;
}

export function Icon({ name, width, height, className }: IconProps) {
  const sizeProps = {
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    ...(className ? { className } : {}),
  };

  switch (name) {
    case "arrow":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "left":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      );
    case "ne":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      );
    case "search":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          {...sizeProps}
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
      );
    case "source":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5M8.5 11h5M11 8.5v5" />
        </svg>
      );
    case "handshake":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M2 9l4-2.5 4 1.5 2.5-1.5 4 1 5.5 3.5-2.5 4" />
          <path d="M6 6.5L3 14l4 3M19 13.5l-4.5 4.5c-.8.8-2 .8-2.8 0L8 14.5M10 8l-2.5 3c.8.8 2.2.8 3 0L13 8.5" />
        </svg>
      );
    case "doc":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M15 3v4h4M9 12h7M9 16h5" />
        </svg>
      );
    case "shield":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M12 3l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
    case "customs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18M10 12v2h4v-2" />
        </svg>
      );
    case "box":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" />
          <path d="M3 7.5l9 4.5 9-4.5M12 12v9" />
        </svg>
      );
    case "truck":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M2 6h12v11H2zM14 9h4l4 4v4h-8" />
          <circle cx="6.5" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
        </svg>
      );
    case "store":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M3 9l2-5h14l2 5M3 9h18M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M5 12v9h14v-9M10 21v-5h4v5" />
        </svg>
      );
    case "tag":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M3 12V3h9l9 9-9 9z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
      );
    case "book":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-1 .2M20 4v14h-7" />
        </svg>
      );
    case "globe":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          {...sizeProps}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </svg>
      );
    case "star":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
        </svg>
      );
    case "person":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          {...sizeProps}
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c1-5 4.5-7 8-7s7 2 8 7" />
        </svg>
      );
    case "wa":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.1.7a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z" />
        </svg>
      );
    case "li":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
        </svg>
      );
    case "fb":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4z" />
        </svg>
      );
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...sizeProps}
        >
          <path d="M17.8 3h3.3l-7.2 8.2L22.4 21h-6.6l-5.2-6.8L4.7 21H1.4l7.7-8.8L1 3h6.8l4.7 6.2zm-1.2 16h1.8L7.4 4.9H5.5z" />
        </svg>
      );
    case "copy":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          {...sizeProps}
        >
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3" />
        </svg>
      );
  }
}

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`${BASE_PATH}/m5c-logo-noBg.svg`}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        flexShrink: 0,
      }}
    />
  );
}

export function BrandLogo() {
  return (
    <>
      <BrandMark />
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "start",
          textAlign: "left",
          lineHeight: 1.05,
        }}
      >
        <b
          style={{
            fontSize: "1.6rem",
            lineHeight: 1.05,
            letterSpacing: "0.01em",
            whiteSpace: "nowrap",
          }}
        >
          M5 Continents
        </b>
        <small
          style={{
            fontSize: ".7rem",
            lineHeight: 1.15,
            letterSpacing: "0.04em",
            marginTop: "2px",
            whiteSpace: "nowrap",
            paddingLeft: "2px",
          }}
        >
          Logistics Solution Pvt Ltd
        </small>
      </span>
    </>
  );
}
