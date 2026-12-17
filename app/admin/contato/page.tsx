import { Suspense } from "react";
import { saveContact } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field } from "@/components/admin/Field";
import { Card } from "@/components/ui/Card";
import { getAdminData } from "@/lib/admin-data";

async function ContactContent() {
  const { admin, site } = await getAdminData();

  return (
    <AdminShell email={admin.email} title="Contato">
      <Card>
        <AdminForm action={saveContact}>
          <Field
            name="whatsapp_url"
            label="Link do grupo do WhatsApp"
            type="url"
            inputMode="url"
            defaultValue={site?.whatsapp_url}
            placeholder="https://chat.whatsapp.com/..."
            hint="Deixe vazio para esconder os botões do WhatsApp."
          />
          <Field
            name="contact_information"
            label="Outras informações de contato (opcional)"
            multiline
            rows={3}
            defaultValue={site?.contact_information}
            maxLength={500}
            hint="Aparece no site. Não coloque número de telefone pessoal aqui se não quiser que ele fique público."
          />
        </AdminForm>
      </Card>
    </AdminShell>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ContactContent />
    </Suspense>
  );
}
