import type { ArtKey } from "@/lib/catalog";

function ArtShapes({ kind }: { kind: ArtKey }) {
  const strokeProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  switch (kind) {
    case "cleanser":
      return (
        <>
          <path d="M75 40h50l-6 120H81z" {...strokeProps} />
          <rect x="84" y="160" width="32" height="18" rx="2" fill="#EA1B40" />
          <path d="M86 82h28" {...strokeProps} />
        </>
      );
    case "toner":
      return (
        <>
          <rect x="88" y="24" width="24" height="20" rx="2" fill="currentColor" />
          <rect x="70" y="44" width="60" height="134" rx="6" {...strokeProps} />
          <path d="M84 92h32M84 104h20" {...strokeProps} />
        </>
      );
    case "serum":
      return (
        <>
          <rect x="94" y="16" width="12" height="22" rx="6" fill="currentColor" />
          <rect x="86" y="38" width="28" height="16" fill="#EA1B40" />
          <rect x="74" y="54" width="52" height="124" rx="8" {...strokeProps} />
          <path d="M88 100h24" {...strokeProps} />
        </>
      );
    case "sunscreen":
      return (
        <>
          <path d="M70 26h60l-8 136H78z" {...strokeProps} />
          <rect x="76" y="162" width="48" height="18" rx="2" fill="currentColor" />
          <circle cx="100" cy="76" r="14" fill="#EA1B40" />
          <path d="M86 112h28" {...strokeProps} />
        </>
      );
    case "mask":
      return (
        <>
          <rect x="48" y="30" width="104" height="146" rx="4" {...strokeProps} />
          <path d="M48 54h104" {...strokeProps} strokeDasharray="4 6" />
          <rect x="76" y="84" width="48" height="60" rx="24" {...strokeProps} />
          <rect x="48" y="160" width="104" height="16" fill="#EA1B40" />
        </>
      );
    case "care":
      return (
        <>
          <circle cx="100" cy="106" r="54" {...strokeProps} />
          <circle cx="100" cy="106" r="34" {...strokeProps} />
          <circle cx="100" cy="106" r="12" fill="#EA1B40" />
        </>
      );
    case "noodles":
      return (
        <>
          <path d="M36 96h128q0 66-64 66T36 96z" {...strokeProps} />
          <path d="M56 96q8-16 16 0t16 0 16 0 16 0 16 0" {...strokeProps} />
          <path d="M124 30l-24 66M142 34l-28 62" {...strokeProps} />
          <rect x="74" y="124" width="52" height="6" fill="#EA1B40" />
        </>
      );
    case "snacks":
      return (
        <>
          <path d="M60 36h80v136H60z" {...strokeProps} />
          <path d="M60 50h80M60 158h80" {...strokeProps} />
          <circle cx="100" cy="104" r="20" fill="#EA1B40" />
        </>
      );
    case "sauce":
      return (
        <>
          <rect x="52" y="60" width="96" height="20" rx="3" fill="currentColor" />
          <path d="M56 80h88l-8 92H64z" {...strokeProps} />
          <rect x="74" y="108" width="52" height="30" fill="#EA1B40" />
        </>
      );
    case "seaweed":
      return (
        <>
          <rect x="48" y="44" width="104" height="100" rx="3" {...strokeProps} />
          <path d="M48 69h104M48 94h104M48 119h104" {...strokeProps} />
          <rect x="74" y="152" width="52" height="16" rx="2" fill="#EA1B40" />
        </>
      );
    case "drinks":
      return (
        <>
          <path d="M54 64l10-20h28l10 20v110H54z" {...strokeProps} />
          <path d="M54 64h48" {...strokeProps} />
          <rect x="118" y="76" width="34" height="98" rx="6" {...strokeProps} />
          <rect x="118" y="106" width="34" height="18" fill="#EA1B40" />
        </>
      );
    case "rte":
      return (
        <>
          <rect x="36" y="88" width="128" height="70" rx="6" {...strokeProps} />
          <path d="M36 106h128" {...strokeProps} />
          <path d="M60 88q40-34 80 0" {...strokeProps} />
          <rect x="80" y="126" width="40" height="8" fill="#EA1B40" />
        </>
      );
    case "specialty":
      return (
        <>
          <rect x="74" y="34" width="52" height="16" rx="2" fill="currentColor" />
          <path
            d="M66 50h68q10 16 10 40v72q0 12-12 12H68q-12 0-12-12V90q0-24 10-40z"
            {...strokeProps}
          />
          <rect x="70" y="104" width="60" height="34" fill="#EA1B40" />
        </>
      );
    case "cream":
    case "jar":
    default:
      return (
        <>
          <rect x="52" y="70" width="96" height="20" rx="3" fill="currentColor" />
          <rect x="56" y="90" width="88" height="80" rx="6" {...strokeProps} />
          <path d="M84 130h32" {...strokeProps} />
        </>
      );
  }
}

export function ProductArt({
  kind,
  style,
}: {
  kind: ArtKey;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" style={style}>
      <ArtShapes kind={kind} />
    </svg>
  );
}

export function PostCover({
  kind,
  title,
}: {
  kind: ArtKey;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={`Illustration: ${title}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="300" fill="#F2F2F2" />
      <rect x="0" y="262" width="400" height="38" fill="#EA1B40" opacity=".08" />
      <g transform="translate(110 55) scale(.95)">
        <ArtShapes kind={kind} />
      </g>
    </svg>
  );
}
