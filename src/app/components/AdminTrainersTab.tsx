import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Trash2, CheckCircle2, XCircle, GraduationCap, User, Plus } from "lucide-react";
import {
  adminGetTrainers,
  adminGetTrainerApplications,
  adminCreateTrainer,
  adminUpdateTrainer,
  adminDeleteTrainer,
  adminApproveTrainerApplication,
  adminRejectTrainerApplication,
  uploadImage,
} from "../data/api";
import type { Trainer, TrainerApplication } from "../data/types";

const FIELDS: { key: keyof Trainer; label: string; type?: string; textarea?: boolean; placeholder?: string }[] = [
  { key: "nombre", label: "Nombre completo *" },
  { key: "empresa", label: "Empresa / marca" },
  { key: "zonas", label: "Zonas o distritos *", textarea: true },
  { key: "tarifas", label: "Tarifas *", textarea: true },
  { key: "instagram", label: "Instagram (URL)", type: "url", placeholder: "https://www.instagram.com/..." },
  { key: "facebook", label: "Facebook (URL)", type: "url", placeholder: "https://www.facebook.com/..." },
  { key: "tiktok", label: "TikTok (URL)", type: "url", placeholder: "https://www.tiktok.com/@..." },
  { key: "whatsapp", label: "WhatsApp (privado)", placeholder: "+51..." },
  { key: "email", label: "Email (privado)", type: "email" },
];

const inputClass =
  "w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary";

function Avatar({ src, name }: { src?: string; name: string }) {
  return src ? (
    <img src={src} alt={name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
  ) : (
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
      <User className="w-6 h-6 text-primary" />
    </div>
  );
}

function Details({ t }: { t: Partial<Trainer> }) {
  return (
    <div className="px-4 pb-4 border-t border-border pt-4 space-y-2 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
      <p><strong className="text-foreground">Zonas:</strong> {t.zonas}</p>
      <p className="whitespace-pre-line"><strong className="text-foreground">Tarifas:</strong> {t.tarifas}</p>
      {t.instagram && <p><strong className="text-foreground">Instagram:</strong> {t.instagram}</p>}
      {t.facebook && <p><strong className="text-foreground">Facebook:</strong> {t.facebook}</p>}
      {t.tiktok && <p><strong className="text-foreground">TikTok:</strong> {t.tiktok}</p>}
      {t.whatsapp && <p><strong className="text-foreground">WhatsApp:</strong> {t.whatsapp}</p>}
      {t.email && <p><strong className="text-foreground">Email:</strong> {t.email}</p>}
    </div>
  );
}

export function AdminTrainersTab({ password }: { password: string }) {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [applications, setApplications] = useState<TrainerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Trainer> | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [t, a] = await Promise.all([adminGetTrainers(password), adminGetTrainerApplications(password)]);
      setTrainers(t);
      setApplications(a);
    } catch (err) {
      console.error("Error loading trainers:", err);
    } finally {
      setLoading(false);
    }
  }, [password]);

  useEffect(() => { load(); }, [load]);

  const run = async (id: string, fn: () => Promise<unknown>) => {
    setBusy(id);
    try {
      await fn();
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(null);
    }
  };

  const save = async () => {
    if (!form) return;
    setError("");
    if (!form.nombre?.trim() || !form.zonas?.trim() || !form.tarifas?.trim() || !form.foto) {
      return setError("Foto, nombre, zonas y tarifas son obligatorios.");
    }
    if (!form.instagram?.trim() && !form.facebook?.trim() && !form.tiktok?.trim()) {
      return setError("Agrega al menos una red social.");
    }
    await run("form", async () => {
      if (form.id) await adminUpdateTrainer(password, form.id, form);
      else await adminCreateTrainer(password, form);
      setForm(null);
    });
  };

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((p) => ({ ...p, foto: url }));
    } catch {
      setError("No se pudo subir la foto.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <button
        onClick={() => { setError(""); setForm({ nombre: "", empresa: "", foto: "", zonas: "", tarifas: "", instagram: "", facebook: "", tiktok: "", whatsapp: "", email: "" }); }}
        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:opacity-90"
        style={{ fontSize: "0.875rem" }}
      >
        <Plus className="w-4 h-4" /> Nuevo adiestrador
      </button>

      {/* Applications */}
      <section className="space-y-3">
        <h3 style={{ fontWeight: 600 }}>Postulaciones pendientes ({applications.length})</h3>
        {applications.length === 0 && (
          <p className="text-muted-foreground" style={{ fontSize: "0.875rem" }}>No hay postulaciones nuevas.</p>
        )}
        {applications.map((a) => (
          <div key={a.id} className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setExpanded(expanded === a.id ? null : a.id)}>
              <div className="flex items-center gap-4">
                <Avatar src={a.foto} name={a.nombre} />
                <div>
                  <p style={{ fontWeight: 500 }}>{a.nombre}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>{a.empresa}</p>
                </div>
              </div>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                {busy === a.id ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <button onClick={() => run(a.id, () => adminApproveTrainerApplication(password, a.id))} className="p-2 text-green-700 hover:bg-green-50 rounded-lg" title="Aprobar y publicar"><CheckCircle2 className="w-4 h-4" /></button>
                    <button onClick={() => confirm("Descartar esta postulacion?") && run(a.id, () => adminRejectTrainerApplication(password, a.id))} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg" title="Descartar"><XCircle className="w-4 h-4" /></button>
                  </>
                )}
              </div>
            </div>
            {expanded === a.id && <Details t={a} />}
          </div>
        ))}
      </section>

      {/* Published */}
      <section className="space-y-3">
        <h3 style={{ fontWeight: 600 }}>Publicados ({trainers.length})</h3>
        {trainers.length === 0 && (
          <div className="text-center py-12 bg-card border border-border rounded-2xl">
            <GraduationCap className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground" style={{ fontSize: "0.875rem" }}>Aun no hay adiestradores publicados.</p>
          </div>
        )}
        {trainers.map((t) => (
          <div key={t.id} className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setExpanded(expanded === t.id ? null : t.id)}>
              <div className="flex items-center gap-4">
                <Avatar src={t.foto} name={t.nombre} />
                <div>
                  <p style={{ fontWeight: 500 }}>{t.nombre}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>{t.empresa}</p>
                </div>
              </div>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                {busy === t.id ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    <button onClick={() => { setError(""); setForm({ ...t }); }} className="p-2 text-muted-foreground hover:bg-muted rounded-lg" title="Editar"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => confirm("Eliminar este adiestrador?") && run(t.id, () => adminDeleteTrainer(password, t.id))} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg" title="Eliminar"><Trash2 className="w-4 h-4" /></button>
                  </>
                )}
              </div>
            </div>
            {expanded === t.id && <Details t={t} />}
          </div>
        ))}
      </section>

      {/* Form modal */}
      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4" onClick={() => setForm(null)}>
          <div className="bg-background border border-border rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border">
              <h2 style={{ fontSize: "1.125rem", fontWeight: 600 }}>{form.id ? "Editar adiestrador" : "Nuevo adiestrador"}</h2>
            </div>
            <div className="p-6 space-y-4">
              <label className="flex items-center gap-4 p-3 border border-dashed border-border rounded-xl cursor-pointer hover:border-primary">
                <Avatar src={form.foto} name="foto" />
                <span className="text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                  {uploading ? "Subiendo..." : form.foto ? "Cambiar foto *" : "Subir foto del rostro *"}
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
              </label>
              {FIELDS.map(({ key, label, type, textarea, placeholder }) => (
                <div key={key}>
                  <label className="block mb-1.5" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{label}</label>
                  {textarea ? (
                    <textarea rows={3} value={(form[key] as string) || ""} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className={`${inputClass} resize-none`} />
                  ) : (
                    <input type={type || "text"} value={(form[key] as string) || ""} placeholder={placeholder} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} className={inputClass} />
                  )}
                </div>
              ))}
              {error && <p className="text-destructive" style={{ fontSize: "0.875rem" }}>{error}</p>}
            </div>
            <div className="p-4 border-t border-border flex gap-2">
              <button onClick={save} disabled={busy === "form" || uploading} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 disabled:opacity-40" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                {busy === "form" && <Loader2 className="w-4 h-4 animate-spin" />}
                {form.id ? "Guardar cambios" : "Crear adiestrador"}
              </button>
              <button onClick={() => setForm(null)} className="px-4 py-2.5 border border-border rounded-xl hover:bg-muted" style={{ fontSize: "0.875rem" }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
