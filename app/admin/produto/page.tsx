import { Suspense } from "react";
import { saveProduct } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field } from "@/components/admin/Field";
import { ImageManager } from "@/components/admin/ImageManager";
import { Card } from "@/components/ui/Card";
import { getAdminData } from "@/lib/admin-data";

async function ProductContent() {
  const { admin, product } = await getAdminData();

  return (
    <AdminShell email={admin.email} title="Produto">
      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Fotos</h2>
        {product ? (
          <ImageManager initialMain={product.image_url} initialExtra={product.additional_images ?? []} />
        ) : (
          <p className="text-sm text-text-secondary">Salve os dados do produto abaixo antes de enviar fotos.</p>
        )}
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-semibold">Informações</h2>
        <AdminForm action={saveProduct}>
          <Field name="name" label="Nome do produto" defaultValue={product?.name} maxLength={120} />
          <Field name="description" label="Descrição" multiline rows={3} defaultValue={product?.description} maxLength={2000} />
          <Field name="model" label="Modelo" defaultValue={product?.model} maxLength={120} />
          <Field name="storage" label="Armazenamento" defaultValue={product?.storage} maxLength={60} />
          <Field
            name="condition_description"
            label="Estado de conservação"
            multiline
            rows={2}
            defaultValue={product?.condition_description}
            maxLength={500}
          />
          <Field
            name="accessories"
            label="O que acompanha"
            multiline
            rows={5}
            defaultValue={product?.accessories?.join("\n")}
            hint="Um item por linha (até 20)."
          />
        </AdminForm>
      </Card>
    </AdminShell>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ProductContent />
    </Suspense>
  );
}
