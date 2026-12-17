import { Check } from "lucide-react";
import { ProductGallery } from "@/components/ProductGallery";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Product } from "@/types";

function Pending() {
  return <span className="text-text-muted">A confirmar</span>;
}

/** Seção "Sobre o produto": fotos e especificações (só as confirmadas). */
export function ProductDetails({ product }: { product: Product }) {
  const rows: Array<{ label: string; value: React.ReactNode }> = [
    { label: "Modelo", value: product.model ?? <Pending /> },
    { label: "Armazenamento", value: product.storage ?? <Pending /> },
    { label: "Estado", value: product.conditionDescription ?? <Pending /> },
  ];
  const hasPhotos = product.images.length > 0;

  return (
    <section id="produto" aria-labelledby="produto-titulo" className="scroll-mt-20">
      <Card padding="lg" className="space-y-5">
        <SectionTitle
          id="produto-titulo"
          eyebrow="Produto anunciado"
          title={product.name}
          description={product.description ?? undefined}
        />
        <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
          <div>
            <ProductGallery images={product.images} productName={product.name} />
            {hasPhotos && (
              <p className="mt-2 text-center text-xs text-text-muted">Foto real do aparelho enviada pelo vendedor.</p>
            )}
          </div>

          <div className="space-y-4">
            <dl className="divide-y divide-line rounded-xl border border-line bg-ink-950/40">
              {rows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 px-4 py-3 text-sm">
                  <dt className="text-text-secondary">{row.label}</dt>
                  <dd className="text-right font-medium text-text-primary">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="rounded-xl border border-line bg-ink-950/40 px-4 py-3">
              <h3 className="text-sm font-semibold text-text-secondary">Acompanha</h3>
              {product.accessories?.length ? (
                <ul className="mt-2 space-y-2">
                  {product.accessories.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-text-primary">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm">
                  <Pending />
                </p>
              )}
            </div>
          </div>
        </div>
        <p className="text-xs text-text-muted">
          As informações do aparelho foram passadas pelo vendedor. Itens sem confirmação aparecem como “A confirmar”.
        </p>
      </Card>
    </section>
  );
}
