"use client";

import { CheckCircle2, CircleAlert, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import { setProductImages, type FormState } from "@/app/admin/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX_EXTRA = 8;

/**
 * Envia fotos direto do navegador para a pasta "product-images" do Supabase.
 * Quem garante que só o administrador consegue enviar são as regras (RLS) do banco;
 * aqui no navegador fica só a chave pública.
 */
export function ImageManager({ initialMain, initialExtra }: { initialMain: string | null; initialExtra: string[] }) {
  const [main, setMain] = useState(initialMain);
  const [extra, setExtra] = useState(initialExtra);
  const [status, setStatus] = useState<FormState>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, startSaving] = useTransition();
  const mainInput = useRef<HTMLInputElement>(null);
  const extraInput = useRef<HTMLInputElement>(null);
  const busy = uploading || saving;

  function save(nextMain: string | null, nextExtra: string[]) {
    startSaving(async () => {
      const result = await setProductImages(nextMain, nextExtra);
      setStatus(result);
      if (result?.ok) {
        setMain(nextMain);
        setExtra(nextExtra);
      }
    });
  }

  async function upload(files: FileList | null): Promise<string[] | null> {
    if (!files || files.length === 0) return null;
    const list = Array.from(files);
    const invalid = list.find((file) => !TYPES[file.type] || file.size > MAX_BYTES);
    if (invalid) {
      setStatus({ ok: false, message: "Use fotos JPG, PNG ou WEBP de até 5 MB." });
      return null;
    }

    setUploading(true);
    setStatus(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const urls: string[] = [];
      for (const file of list) {
        const path = `produto/${crypto.randomUUID()}.${TYPES[file.type]}`;
        const { error } = await supabase.storage
          .from("product-images")
          .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
        if (error) throw error;
        urls.push(supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl);
      }
      return urls;
    } catch (error) {
      console.error("[admin] upload", error);
      setStatus({ ok: false, message: "Não foi possível enviar a foto. Confira se você ainda está logado e tente de novo." });
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function onMainSelected(files: FileList | null) {
    const urls = await upload(files);
    if (urls?.[0]) save(urls[0], extra);
    if (mainInput.current) mainInput.current.value = "";
  }

  async function onExtraSelected(files: FileList | null) {
    if (files && extra.length + files.length > MAX_EXTRA) {
      setStatus({ ok: false, message: `No máximo ${MAX_EXTRA} fotos extras.` });
      return;
    }
    const urls = await upload(files);
    if (urls) save(main, [...extra, ...urls]);
    if (extraInput.current) extraInput.current.value = "";
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm font-medium">Foto principal</p>
        <div className="relative aspect-[3/4] w-full max-w-60 overflow-hidden rounded-2xl border border-line bg-ink-950/60">
          {main ? (
            <Image src={main} alt="Foto principal do produto" fill sizes="240px" className="object-cover" />
          ) : (
            <span className="grid h-full place-items-center text-sm text-text-muted">Sem foto</span>
          )}
        </div>
        <input
          ref={mainInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          id="foto-principal"
          disabled={busy}
          onChange={(event) => onMainSelected(event.target.files)}
        />
        <label
          htmlFor="foto-principal"
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-navy-800/80 px-4 text-sm font-semibold hover:border-electric-500/60"
        >
          <ImagePlus aria-hidden className="size-4" /> Trocar foto principal
        </label>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">
          Fotos extras <span className="text-text-muted">({extra.length}/{MAX_EXTRA})</span>
        </p>
        {extra.length > 0 && (
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {extra.map((url, index) => (
              <li key={url} className="space-y-1">
                <div className="relative aspect-square overflow-hidden rounded-xl border border-line">
                  <Image src={url} alt={`Foto extra ${index + 1}`} fill sizes="120px" className="object-cover" />
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => save(url, [...extra.filter((item) => item !== url), ...(main ? [main] : [])])}
                    aria-label={`Usar foto extra ${index + 1} como principal`}
                    className="grid h-9 flex-1 place-items-center rounded-lg ring-1 ring-line text-text-secondary hover:text-cyan-300"
                  >
                    <Star aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => save(main, extra.filter((item) => item !== url))}
                    aria-label={`Remover foto extra ${index + 1}`}
                    className="grid h-9 flex-1 place-items-center rounded-lg ring-1 ring-line text-text-secondary hover:text-danger"
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <input
          ref={extraInput}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          id="fotos-extras"
          disabled={busy || extra.length >= MAX_EXTRA}
          onChange={(event) => onExtraSelected(event.target.files)}
        />
        <label
          htmlFor="fotos-extras"
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-navy-800/80 px-4 text-sm font-semibold hover:border-electric-500/60"
        >
          <ImagePlus aria-hidden className="size-4" /> Adicionar fotos extras
        </label>
      </div>

      <p className="text-xs text-text-muted">
        Use somente fotos reais do aparelho. JPG, PNG ou WEBP, até 5 MB cada. A estrela transforma a foto extra em
        principal.
      </p>

      {busy && (
        <p role="status" className="flex items-center gap-2 text-sm text-text-secondary">
          <Loader2 aria-hidden className="size-4 animate-spin" /> {uploading ? "Enviando foto…" : "Salvando…"}
        </p>
      )}
      {!busy && status && (
        <p
          role="status"
          className={
            status.ok
              ? "flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
              : "flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
          }
        >
          {status.ok ? (
            <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
          ) : (
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          )}
          {status.message}
        </p>
      )}
    </div>
  );
}
