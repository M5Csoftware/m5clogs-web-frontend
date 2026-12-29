import { BASE_PATH } from "@/lib/config";

interface ResponsiveImgProps {
  name: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: "lazy" | "eager";
}

export function ResponsiveImg({
  name,
  alt,
  className,
  style,
  loading = "lazy",
}: ResponsiveImgProps) {
  return (
    <picture style={{ display: "contents" }}>
      <source
        media="(max-width: 768px)"
        srcSet={`${BASE_PATH}/images/site-v2/mobile/${name}.webp`}
        type="image/webp"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}/images/site-v2/desktop/${name}.webp`}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}
