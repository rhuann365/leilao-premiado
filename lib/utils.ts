/**
 * Junta classes CSS ignorando valores vazios.
 * Ex.: cn("a", condicao && "b") -> "a b" ou "a"
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formata um número como moeda brasileira. Ex.: 70 -> "R$ 70,00" */
export function formatBRL(value: number): string {
  return brl.format(value);
}

/** Formata centavos como moeda. Ex.: 7000 -> "R$ 70,00" */
export function formatCents(cents: number): string {
  return brl.format(cents / 100);
}

/** Formata número inteiro com separador brasileiro. Ex.: 3500 -> "3.500" */
export function formatInteger(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(value);
}

/** Limita um número entre um mínimo e um máximo. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Calcula o percentual de progresso (0 a 100), sem dividir por zero. */
export function percentOf(current: number, goal: number): number {
  if (goal <= 0) return 0;
  return clamp((current / goal) * 100, 0, 100);
}
