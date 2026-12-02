import Image from "next/image";
import type { ProductShotImage } from "@/lib/product-shots";

type ProductShotProps = {
  shot: ProductShotImage;
  /** Above the fold: load it first. */
  priority?: boolean;
  /** How wide it shows, for the browser to pick a size. */
  sizes?: string;
  className?: string;
};

/** A screenshot of the app in a soft frame. */
export function ProductShot({
  shot,
  priority = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  className,
}: ProductShotProps) {
  return (
    <div className={className ? `product-shot ${className}` : "product-shot"}>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}
