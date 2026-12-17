import { z } from "zod";

/** Mantém só os dígitos. "(11) 91234-5678" -> "11912345678" */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Máscara de telefone brasileiro enquanto a pessoa digita.
 * Fixo: (11) 1234-5678 · Celular: (11) 91234-5678
 */
export function formatBrazilianPhone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `(${ddd}) ${rest}`;
  if (digits.length <= 10) return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
}

const VALID_DDD = /^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])$/;

/** Regras do formulário de identificação do visitante. */
export const visitorSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Digite pelo menos 2 letras.")
    .max(40, "Use no máximo 40 caracteres.")
    .regex(/^[\p{L}\p{N} .'_-]+$/u, "Use apenas letras, números, espaço, ponto, hífen ou sublinhado."),
  phone: z
    .string()
    .transform(onlyDigits)
    .refine((digits) => digits.length === 10 || digits.length === 11, "Digite o DDD e o número completo.")
    .refine((digits) => VALID_DDD.test(digits.slice(0, 2)), "DDD inválido.")
    .refine((digits) => digits.length === 10 || digits[2] === "9", "Celular deve começar com 9 depois do DDD."),
  consent: z.literal(true, "Para continuar, marque a caixa de consentimento."),
});

export type VisitorInput = z.input<typeof visitorSchema>;

/* ------------------------------------------------------------------ */
/* Painel administrativo                                               */
/* ------------------------------------------------------------------ */

/** Texto opcional: vazio vira null. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use no máximo ${max} caracteres.`)
    .transform((value) => (value === "" ? null : value));

/** Valor em reais digitado como "70", "70,00" ou "70.00". */
const money = (label: string) =>
  z
    .string()
    .trim()
    .transform((value) => {
      const clean = value.replace(/[R$\s]/g, "");
      // Com vírgula: formato brasileiro (1.000,50). Sem vírgula: 70 ou 70.00.
      return Number(clean.includes(",") ? clean.replace(/\./g, "").replace(",", ".") : clean);
    })
    .refine((value) => Number.isFinite(value) && value > 0, `${label}: digite um valor maior que zero.`)
    .refine((value) => value <= 100000, `${label}: valor muito alto.`)
    .transform((value) => Math.round(value * 100) / 100);

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Digite um e-mail válido."),
  password: z.string().min(6, "A senha tem pelo menos 6 caracteres.").max(200),
});

export const productSchema = z.object({
  name: z.string().trim().min(1, "Digite o nome do produto.").max(120),
  description: optionalText(2000),
  model: optionalText(120),
  storage: optionalText(60),
  condition_description: optionalText(500),
  /** Um acessório por linha. */
  accessories: z
    .string()
    .max(3000)
    .transform((value) =>
      value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 20),
    ),
});

export const campaignSchema = z.object({
  title: z.string().trim().min(1, "Digite o título.").max(80),
  goal_amount: money("Meta"),
  reference_participation_amount: money("Valor de referência"),
  demonstration_increment: money("Incremento"),
  description: optionalText(2000),
});

const whatsappUrl = z
  .string()
  .trim()
  .transform((value) => (value === "" ? null : value))
  .refine(
    (value) => value === null || /^https:\/\/(chat\.whatsapp\.com|wa\.me|api\.whatsapp\.com)\/\S+$/.test(value),
    "Use um link de convite do WhatsApp, por exemplo https://chat.whatsapp.com/...",
  );

export const contactSchema = z.object({
  whatsapp_url: whatsappUrl,
  contact_information: optionalText(500),
});

export const siteSettingsSchema = z.object({
  brand_name: z.string().trim().min(1, "Digite o nome da plataforma.").max(60),
  delivery_information: optionalText(2000),
});

/** Primeira mensagem de erro de cada campo, para mostrar no formulário. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    result[key] ??= issue.message;
  }
  return result;
}
