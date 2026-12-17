import { Suspense } from "react";
import { saveSiteSettings } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field } from "@/components/admin/Field";
import { Card } from "@/components/ui/Card";
import { DEFAULT_DELIVERY_TEXT } from "@/components/DeliveryInformation";
import { getAdminData } from "@/lib/admin-data";

async function SettingsContent() {
  const { admin, site } = await getAdminData();

  return (
    <AdminShell email={admin.email} title="Configurações">
      <Card>
        <AdminForm action={saveSiteSettings}>
          <Field
            name="brand_name"
            label="Nome da plataforma"
            defaultValue={site?.brand_name}
            maxLength={60}
            hint="Aparece no topo e no rodapé do site."
          />
          <Field
            name="delivery_information"
            label="Texto de entrega"
            multiline
            rows={6}
            defaultValue={site?.delivery_information ?? DEFAULT_DELIVERY_TEXT}
            maxLength={2000}
          />
        </AdminForm>
      </Card>
      <p className="text-xs text-text-muted">Logo e cores do site ficam no código e não são alterados por aqui.</p>
    </AdminShell>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <SettingsContent />
    </Suspense>
  );
}
