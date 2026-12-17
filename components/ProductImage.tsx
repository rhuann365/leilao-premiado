import { Gamepad2 } from "lucide-react";
import Image from "next/image";
import type { ProductImage as ProductImageType } from "@/types";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  image?: ProductImageType;
  /** "compact" = miniatura do topo; "large" = foto principal da seção do produto. */
  size?: "compact" | "large";
  priority?: boolean;
  className?: string;
};

/**
 * Mostra a foto oficial do produto, ou um espaço reservado claramente
 * identificado quando o administrador ainda não enviou fotos.
 */
export function ProductImage({ image, size = "large", priority, className }: ProductImageProps) {
  const isCompact = size === "compact";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-navy-800 to-ink-950",
        isCompact ? "aspect-square" : image ? "aspect-[3/4]" : "aspect-[4/3]",
        className,
      )}
    >
      {image ? (
        <Image
          src={image.url}
          alt={image.alt}
          fill
          priority={priority}
          sizes={isCompact ? "96px" : "(min-width: 1024px) 480px, 100vw"}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span
            aria-hidden
            className="absolute size-2/3 rounded-full bg-electric-500/15 blur-2xl"
          />
          <div className="relative flex flex-col items-center gap-2 px-3 text-center">
            <Gamepad2
              aria-hidden
              className={cn("text-cyan-400/80", isCompact ? "size-8" : "size-14")}
              strokeWidth={1.5}
            />
            {isCompact ? (
              <span className="sr-only">Imagem demonstrativa: foto oficial ainda não enviada</span>
            ) : (
              <>
                <span className="text-sm font-semibold text-text-primary">Imagem demonstrativa</span>
                <span className="text-xs text-text-muted">A foto oficial do aparelho será enviada pelo administrador.</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
