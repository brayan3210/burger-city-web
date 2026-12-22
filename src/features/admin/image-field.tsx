"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadImageAction } from "./actions";
import { ErrorText } from "./ui";
import { useSave } from "./use-save";

const MAX_SIDE = 1600;

/** Reduce la foto a 1600 px y la pasa a WebP (o JPG si el navegador no sabe crear WebP). */
async function compress(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const toBlob = (type: string) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.82));
  let blob = await toBlob("image/webp");
  if (blob?.type !== "image/webp") blob = await toBlob("image/jpeg");
  if (!blob) throw new Error("sin imagen");
  return new File([blob], "foto", { type: blob.type });
}

export function ImageField({ label, url, onChange }: { label: string; url?: string; onChange: (path: string | null) => void }) {
  const id = useId();
  const [preview, setPreview] = useState<string | null>(null);
  const { pending, error, setError, save } = useSave();
  const shown = preview ?? url;

  const pick = (file: File | undefined) => {
    if (!file) return;
    save(
      async () => {
        let small: File;
        try {
          small = await compress(file);
        } catch {
          return { ok: false, error: "No se pudo leer esa foto. Prueba con una JPG o PNG." };
        }
        const form = new FormData();
        form.set("file", small);
        const res = await uploadImageAction(form);
        if (res.ok) setPreview(URL.createObjectURL(small));
        return res;
      },
      (path) => onChange(path),
    );
  };

  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      <div className="wood relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border border-line">
        {shown ? (
          <Image src={shown} alt="Foto actual" fill sizes="460px" unoptimized={!!preview} className="object-contain" />
        ) : (
          <p className="text-smoke">Sin foto</p>
        )}
        {pending && (
          <div role="status" className="absolute inset-0 grid place-items-center bg-ink/70">
            <span className="flex items-center gap-2 font-semibold">
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Subiendo…
            </span>
          </div>
        )}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          type="file"
          accept="image/*"
          disabled={pending}
          className="peer sr-only"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <label
          htmlFor={id}
          className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/60 font-semibold text-gold hover:bg-gold/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold"
        >
          <ImagePlus className="h-4 w-4" aria-hidden /> {shown ? "Cambiar foto" : "Subir foto"}
        </label>
        {shown && (
          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setError(null);
              onChange(null);
            }}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-semibold text-smoke hover:text-cream"
          >
            <Trash2 className="h-4 w-4" aria-hidden /> Quitar
          </button>
        )}
      </div>
      {error && (
        <div className="mt-2">
          <ErrorText>{error}</ErrorText>
        </div>
      )}
    </div>
  );
}
