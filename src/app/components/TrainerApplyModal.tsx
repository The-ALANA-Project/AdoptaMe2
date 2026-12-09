import { useState } from "react";
import { X, Loader2, CheckCircle2, ImagePlus } from "lucide-react";
import { submitTrainerApplication, uploadImage } from "../data/api";

const EMPTY = {
  nombre: "",
  empresa: "",
  foto: "",
  zonas: "",
  tarifas: "",
  instagram: "",
  facebook: "",
  tiktok: "",
  email: "",
  whatsapp: "",
};

const inputClass =
  "w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary";

export function TrainerApplyModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const update = (k: keyof typeof EMPTY, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      update("foto", await uploadImage(file));
    } catch {
      setError("No se pudo subir la foto. Intenta de nuevo.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.foto) return setError("Sube una foto de tu rostro.");
    if (!form.instagram.trim() && !form.facebook.trim() && !form.tiktok.trim()) {
      return setError("Agrega al menos un perfil de redes sociales (Instagram, Facebook o TikTok).");
    }
    setSubmitting(true);
    try {
      await submitTrainerApplication(form);
      setDone(true);
    } catch (err: any) {
      setError(err.message || "Ocurrio un error al enviar. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  const field = (
    key: keyof typeof EMPTY,
    label: string,
    opts: { type?: string; placeholder?: string; textarea?: boolean; required?: boolean } = {}
  ) => (
    <div>
      <label className="block mb-1.5" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
        {label}
        {opts.required !== false && " *"}
      </label>
      {opts.textarea ? (
        <textarea
          rows={3}
          required={opts.required !== false}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
          placeholder={opts.placeholder}
          className={`${inputClass} resize-none`}
        />
      ) : (
        <input
          type={opts.type || "text"}
          required={opts.required !== false}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
          placeholder={opts.placeholder}
          className={inputClass}
        />
      )}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-background border border-border rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-border flex items-start justify-between gap-4">
          <div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600 }}>Postula como adiestrador</h2>
            <p className="text-muted-foreground mt-1" style={{ fontSize: "0.875rem" }}>
              Revisamos cada postulacion manualmente antes de publicar tu perfil. Todos los campos son obligatorios.
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted" aria-label="Cerrar">
            <X className="w-4 h-4" />
          </button>
        </div>

        {done ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7 text-primary" />
            </div>
            <h3 style={{ fontWeight: 600 }}>Postulacion recibida</h3>
            <p className="text-muted-foreground mt-2 mb-6" style={{ fontSize: "0.9375rem", lineHeight: 1.6 }}>
              Gracias. Revisaremos tu perfil y te contactaremos por WhatsApp o correo.
            </p>
            <button onClick={onClose} className="px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90">
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Face photo */}
            <div>
              <label className="block mb-1.5" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                Foto de tu rostro *
              </label>
              <label className="flex items-center gap-4 p-3 border border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors">
                {form.foto ? (
                  <img src={form.foto} alt="Tu foto" className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImagePlus className="w-5 h-5 text-muted-foreground" />}
                  </div>
                )}
                <span className="text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                  {uploading ? "Subiendo..." : form.foto ? "Cambiar foto" : "Sube una foto clara donde se vea tu cara"}
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
              </label>
            </div>

            {field("nombre", "Nombre completo")}
            {field("empresa", "Empresa o marca", { placeholder: "Si trabajas de forma independiente, escribe tu nombre comercial" })}
            {field("zonas", "Zona o distritos donde trabajas", { placeholder: "Ej. Miraflores, Surco, San Isidro", textarea: true })}
            {field("tarifas", "Tarifas", { placeholder: "Ej. Sesion individual S/ 80, paquete de 8 sesiones S/ 560", textarea: true })}

            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
              <p style={{ fontSize: "0.875rem", fontWeight: 600 }}>Redes sociales (al menos una) *</p>
              {field("instagram", "Instagram", { placeholder: "https://www.instagram.com/tucuenta", required: false })}
              {field("facebook", "Facebook", { placeholder: "https://www.facebook.com/tuperfil", required: false })}
              {field("tiktok", "TikTok", { placeholder: "https://www.tiktok.com/@tucuenta", required: false })}
            </div>

            {field("whatsapp", "WhatsApp (privado, solo para contactarte)", { placeholder: "+51 9XX XXX XXX", type: "tel" })}
            {field("email", "Correo electronico (privado)", { type: "email" })}

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive" style={{ fontSize: "0.875rem" }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || uploading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Enviar postulacion
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
