import type { CSSProperties } from "react";
import type { Media } from "@/content/media";

type Props = {
  media: Media;
  alt: string;
  /** The `sizes` attribute: how wide the image renders. */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: CSSProperties;
  /** CSS object-position override. By default the crop follows the detected face. */
  position?: string;
  /**
   * Zoom in around the face (1 = no zoom). The face stays fixed in place while
   * the photo scales, so it can never be pushed out of the frame.
   */
  zoom?: number;
};

/**
 * Lightweight responsive photo: AVIF → WebP <picture> generated at build time,
 * a 16px blurred placeholder underneath, intrinsic ratio reserved (no layout shift).
 * Cut-outs (transparent backgrounds) are shown whole, with no backdrop.
 */
export default function Photo({ media, alt, sizes = "100vw", className = "", imgClassName = "", priority, style, position, zoom = 1 }: Props) {
  const focus = media.focus && media.focus.by !== "none" ? `${(media.focus.x * 100).toFixed(1)}% ${(media.focus.y * 100).toFixed(1)}%` : undefined;
  const pos = position ?? focus;
  const set = (ext: string) => media.widths.map((w) => `/media/${media.id}-${w}.${ext} ${w}w`).join(", ");
  const fallback = `/media/${media.id}-${media.widths[Math.min(1, media.widths.length - 1)]}.webp`;
  const backdrop: CSSProperties = media.alpha
    ? {}
    : { backgroundColor: media.color, backgroundImage: `url(${media.blur})`, backgroundSize: "cover", backgroundPosition: pos ?? "center" };
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ ...backdrop, ...style }}>
      <picture>
        <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
        <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
        <img
          src={fallback}
          alt={alt}
          width={media.width}
          height={media.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`h-full w-full ${media.alpha ? "object-contain" : "object-cover"} ${imgClassName}`}
          style={{ objectPosition: pos, ...(zoom !== 1 && { transform: `scale(${zoom})`, transformOrigin: pos ?? "center" }) }}
        />
      </picture>
    </div>
  );
}
