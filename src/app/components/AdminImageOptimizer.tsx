import { useState } from "react";
import { Loader2, ImageDown } from "lucide-react";
import { adminUpdateAnimal, compressImage, uploadImage } from "../data/api";
import type { Animal } from "../data/types";

const MAX_BYTES = 300 * 1024; // WhatsApp ignores preview images above ~300KB

export function AdminImageOptimizer({
  password,
  animals,
  onDone,
}: {
  password: string;
  animals: Animal[];
  onDone: () => void;
}) {
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [progress, setProgress] = useState("");

  const run = async () => {
    setRunning(true);
    setLog([]);
    const lines: string[] = [];
    let optimized = 0;
    const withImage = animals.filter((a) => a.imagen);

    for (let i = 0; i < withImage.length; i++) {
      const a = withImage[i];
      setProgress(`${i + 1} / ${withImage.length}: ${a.nombre}`);
      try {
        const res = await fetch(a.imagen);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (blob.size <= MAX_BYTES) continue; // already light enough

        const original = new File([blob], `${a.slug || a.id}.jpg`, { type: blob.type || "image/jpeg" });
        const compressed = await compressImage(original);
        if (compressed.size >= original.size) {
          lines.push(`${a.nombre}: no se pudo reducir`);
          continue;
        }
        const url = await uploadImage(compressed); // already small; re-compress is a no-op
        await adminUpdateAnimal(password, a.id, { imagen: url });
        optimized++;
        lines.push(`${a.nombre}: ${(original.size / 1024).toFixed(0)} KB → ${(compressed.size / 1024).toFixed(0)} KB`);
      } catch (err: any) {
        lines.push(`${a.nombre}: error (${err.message || err})`);
      }
      setLog([...lines]);
    }

    lines.unshift(`Listo. ${optimized} imagen(es) optimizada(s).`);
    setLog([...lines]);
    setProgress("");
    setRunning(false);
    if (optimized > 0) onDone();
  };

  return (
    <div className="mb-6 p-4 bg-card border border-border rounded-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p style={{ fontWeight: 500, fontSize: "0.9375rem" }}>Optimizar imagenes existentes</p>
          <p className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            Reduce las fotos de mas de 300 KB para que se vean bien en WhatsApp.
          </p>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90 disabled:opacity-50"
          style={{ fontSize: "0.875rem" }}
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageDown className="w-4 h-4" />}
          {running ? progress || "Procesando..." : "Optimizar ahora"}
        </button>
      </div>
      {log.length > 0 && (
        <ul className="mt-3 space-y-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
          {log.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      )}
    </div>
  );
}
