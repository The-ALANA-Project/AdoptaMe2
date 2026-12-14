import { useEffect, useState } from "react";
import { Loader2, MapPin, Wallet, Instagram, Facebook, User, GraduationCap, Building2 } from "lucide-react";
import { SEO } from "../components/SEO";
import { TrainerApplyModal } from "../components/TrainerApplyModal";
import { getTrainers } from "../data/api";
import type { Trainer } from "../data/types";

// Same hero photo as the admin login screen
const HERO_IMG =
  "https://images.unsplash.com/photo-1561037404-61cd46aa615b?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const href = (v: string) => (v.startsWith("http") ? v : `https://${v}`);

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.2v-3.46a4.85 4.85 0 01-2-.58z" />
    </svg>
  );
}

export function TrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);

  useEffect(() => {
    getTrainers()
      .then(setTrainers)
      .catch((e) => console.error("Error loading trainers:", e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <SEO
        title="Adiestradores de confianza | AdoptaMe"
        description="Antes de rendirte, pide ayuda a un experto. Conoce a los adiestradores caninos recomendados por AdoptaMe en Peru."
        path="/adiestradores"
      />

      {/* Hero */}
      <section className="relative flex items-end min-h-[32rem] sm:min-h-[36rem]">
        <img src={HERO_IMG} alt="Un perro dorado sonriente" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
          <div className="max-w-md bg-background/70 backdrop-blur-sm border border-background/40 rounded-2xl p-6 shadow-lg">
            <h1 style={{ fontSize: "1.75rem", fontWeight: 600, lineHeight: 1.15 }}>Red de adiestradores</h1>
            <p className="text-foreground/80 mt-2" style={{ fontSize: "0.9375rem", lineHeight: 1.6 }}>
              A veces no entendemos las necesidades de nuestros companeros de cuatro patas, y es normal: muchas veces ni siquiera conocemos su historia completa. Si surgen problemas, no te desanimes y pide ayuda a un experto antes de rendirte.
            </p>
            <button
              onClick={() => setApplyOpen(true)}
              className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl border border-primary hover:bg-transparent hover:text-primary transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Soy adiestrador y quiero postular
            </button>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        ) : trainers.length === 0 ? (
          <div className="text-center py-16 bg-card border border-border rounded-2xl">
            <GraduationCap className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <h2 style={{ fontSize: "1.125rem", fontWeight: 600 }}>Pronto agregaremos adiestradores</h2>
            <p className="text-muted-foreground mt-1" style={{ fontSize: "0.9375rem" }}>
              Estamos verificando a cada profesional uno por uno.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.map((t) => (
              <article key={t.id} className="bg-card border border-border rounded-2xl p-6 flex flex-col">
                <div className="flex items-center gap-4">
                  {t.foto ? (
                    <img src={t.foto} alt={t.nombre} className="w-20 h-20 rounded-full object-cover border-2 border-primary/20" />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 style={{ fontSize: "1.125rem", fontWeight: 600 }}>{t.nombre}</h2>
                    {t.empresa && (
                      <p className="text-muted-foreground flex items-center gap-1.5" style={{ fontSize: "0.875rem" }}>
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{t.empresa}</span>
                      </p>
                    )}
                  </div>
                </div>

                <dl className="mt-5 space-y-3" style={{ fontSize: "0.875rem" }}>
                  <div className="flex gap-2.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>Zonas</dt>
                      <dd style={{ lineHeight: 1.5 }}>{t.zonas}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Wallet className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>Tarifas</dt>
                      <dd style={{ lineHeight: 1.5 }} className="whitespace-pre-line">{t.tarifas}</dd>
                    </div>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-border" style={{ fontSize: "0.8125rem" }}>
                  {t.instagram && (
                    <a href={href(t.instagram)} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-secondary text-primary rounded-lg flex items-center gap-1.5 no-underline hover:opacity-80">
                      <Instagram className="w-3.5 h-3.5" />Instagram
                    </a>
                  )}
                  {t.facebook && (
                    <a href={href(t.facebook)} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-secondary text-primary rounded-lg flex items-center gap-1.5 no-underline hover:opacity-80">
                      <Facebook className="w-3.5 h-3.5" />Facebook
                    </a>
                  )}
                  {t.tiktok && (
                    <a href={href(t.tiktok)} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-secondary text-primary rounded-lg flex items-center gap-1.5 no-underline hover:opacity-80">
                      <TikTokIcon className="w-3.5 h-3.5" />TikTok
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {applyOpen && <TrainerApplyModal onClose={() => setApplyOpen(false)} />}
    </div>
  );
}
