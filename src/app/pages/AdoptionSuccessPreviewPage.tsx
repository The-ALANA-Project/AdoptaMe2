import { Link } from "react-router";
import {
  CheckCircle2,
  Heart,
  Send,
} from "lucide-react";

export function AdoptionSuccessPreviewPage() {
  const animalName = "Luna";
  const applicantEmail = "maria.garcia@correo.com";

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="mb-10">
          <p
            className="text-muted-foreground mb-1"
            style={{ fontSize: "0.8125rem", fontWeight: 500 }}
          >
            PREVIEW TEMPORAL
          </p>
          <h1
            className="text-foreground"
            style={{ fontSize: "1.5rem", fontWeight: 700 }}
          >
            Estados de exito — Solicitud de adopcion
          </h1>
          <p
            className="text-muted-foreground mt-1"
            style={{ fontSize: "0.875rem" }}
          >
            Estos son los elementos que ve el usuario despues de enviar el
            formulario de adopcion en la pagina de un animal.
          </p>
        </div>

        {/* ===== Section 1: Sidebar success card ===== */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-coral-tint text-primary"
              style={{ fontSize: "0.75rem", fontWeight: 500 }}
            >
              1
            </span>
            <h2 style={{ fontSize: "1rem", fontWeight: 600 }}>
              Sidebar — Tarjeta de confirmacion
            </h2>
          </div>
          <p
            className="text-muted-foreground mb-4"
            style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}
          >
            Reemplaza el boton "Quiero adoptar" en la barra lateral derecha
            del perfil del animal.
          </p>

          {/* Simulated sidebar container */}
          <div
            className="rounded-2xl border border-border overflow-hidden"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
          >
            <div className="bg-background p-6 sm:p-8 flex justify-center">
              <div style={{ width: "100%", maxWidth: "340px" }}>
                <div className="p-6 bg-secondary border border-border rounded-2xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="mb-1" style={{ fontSize: "1.125rem" }}>
                    Solicitud enviada
                  </h3>
                  <p
                    className="text-muted-foreground"
                    style={{ fontSize: "0.875rem", lineHeight: 1.6 }}
                  >
                    Revisa tu correo — te enviamos una confirmacion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Section 2: Full-width success state ===== */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-coral-tint text-primary"
              style={{ fontSize: "0.75rem", fontWeight: 500 }}
            >
              2
            </span>
            <h2 style={{ fontSize: "1rem", fontWeight: 600 }}>
              Full-width — Seccion de exito principal
            </h2>
          </div>
          <p
            className="text-muted-foreground mb-4"
            style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}
          >
            Aparece debajo del perfil del animal, reemplazando el formulario
            completo de adopcion.
          </p>

          {/* Simulated full-width success */}
          <div
            className="rounded-2xl border border-border overflow-hidden"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
          >
            <div className="bg-background p-4 sm:p-6">
              {/* Actual success state copied from AnimalDetailPage */}
              <div id="adoption-form" className="scroll-mt-24">
                <div className="p-8 sm:p-12 lg:p-16 bg-card border border-border rounded-2xl text-center">
                  <div className="max-w-lg mx-auto">
                    <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                      <Heart className="w-8 h-8 text-primary" />
                    </div>
                    <h2
                      style={{ fontSize: "1.75rem", fontWeight: 600 }}
                      className="mb-3"
                    >
                      Tu solicitud fue enviada
                    </h2>
                    <p
                      className="text-muted-foreground mb-6"
                      style={{ fontSize: "1rem", lineHeight: 1.7 }}
                    >
                      Gracias por tu interes en adoptar a{" "}
                      <strong className="text-foreground">{animalName}</strong>.
                      Nuestro equipo revisara tu solicitud y te contactaremos
                      pronto para coordinar los siguientes pasos.
                    </p>

                    <div className="p-4 bg-secondary border border-border rounded-xl mb-8 inline-flex items-center gap-3">
                      <Send className="w-5 h-5 text-primary flex-shrink-0" />
                      <p
                        className="text-left"
                        style={{ fontSize: "0.875rem", lineHeight: 1.5 }}
                      >
                        Te enviamos un correo de confirmacion a{" "}
                        <strong>{applicantEmail}</strong>. Revisa tu bandeja de
                        entrada.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Link
                        to="/animales"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl no-underline hover:opacity-90 transition-opacity"
                        style={{ fontWeight: 500, fontSize: "0.9375rem" }}
                      >
                        Conoce mas animales
                      </Link>
                      <button
                        onClick={() =>
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-xl hover:bg-muted transition-colors"
                        style={{ fontWeight: 500, fontSize: "0.9375rem" }}
                      >
                        Volver al perfil de {animalName}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
