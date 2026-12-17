import { Suspense } from "react";
import { saveCampaign } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field } from "@/components/admin/Field";
import { Card } from "@/components/ui/Card";
import { getAdminData } from "@/lib/admin-data";

const money = (value?: number) =>
  value === undefined ? "" : Number(value).toFixed(2).replace(".", ",");

async function CampaignContent() {
  const { admin, campaign } = await getAdminData();

  return (
    <AdminShell email={admin.email} title="Campanha">
      <Card>
        <AdminForm action={saveCampaign}>
          <Field name="title" label="Título" defaultValue={campaign?.title} maxLength={80} />
          <Field
            name="goal_amount"
            label="Meta de referência"
            prefix="R$"
            inputMode="decimal"
            defaultValue={money(campaign?.goal_amount)}
            hint="Exemplo: 70,00"
          />
          <Field
            name="reference_participation_amount"
            label="Valor de referência por lance"
            prefix="R$"
            inputMode="decimal"
            defaultValue={money(campaign?.reference_participation_amount)}
            hint="Exemplo: 1,00"
          />
          <Field
            name="demonstration_increment"
            label="Quanto o indicador sobe a cada lance"
            prefix="R$"
            inputMode="decimal"
            defaultValue={money(campaign?.demonstration_increment)}
            hint="Exemplo: 0,02"
          />
          <Field
            name="description"
            label="Descrição (opcional)"
            multiline
            defaultValue={campaign?.description}
            maxLength={2000}
          />
          <p className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning">
            O modo demonstração não pode ser desligado pelo painel. Cobrança e PIX continuam desativados.
          </p>
        </AdminForm>
      </Card>
    </AdminShell>
  );
}

export default function CampaignPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <CampaignContent />
    </Suspense>
  );
}
