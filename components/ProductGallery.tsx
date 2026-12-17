import { ProductImage } from "@/components/ProductImage";
import type { ProductImage as ProductImageType } from "@/types";

/**
 * Galeria do produto. Sem fotos: um espaço reservado identificado.
 * Com várias fotos: rolagem lateral, deslizando com o dedo no celular.
 */
export function ProductGallery({ images, productName }: { images: ProductImageType[]; productName: string }) {
  if (images.length <= 1) {
    return <ProductImage image={images[0]} size="large" />;
  }

  return (
    <div>
      <ul
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none]"
        aria-label={`Fotos do ${productName}`}
      >
        {images.map((image, index) => (
          <li key={image.url} className="w-[88%] shrink-0 snap-center sm:w-[70%]">
            <ProductImage image={image} size="large" priority={index === 0} />
          </li>
        ))}
      </ul>
      <p className="mt-1 text-center text-xs text-text-muted">Deslize para ver mais fotos ({images.length})</p>
    </div>
  );
}
