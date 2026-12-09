import { useState } from "react";

export function EmailPreviewAdminPage() {
  const animalNombre = "Luna";
  const animalId = "animal-1";
  const nombre = "María García";
  const email = "maria.garcia@correo.com";
  const telefono = "+51 987 654 321";
  const tipoDocumento = "DNI";
  const numeroDocumento = "45678912";
  const departamento = "Lima";
  const provincia = "Lima";
  const distrito = "Miraflores";
  const linkedin = "https://linkedin.com/in/mariagarcia";
  const facebook = "maria.garcia.pe";
  const instagram = "mariagarcia";
  const vivienda = "Departamento con balcon, piso 3";
  const otrasMascotas = "Un gato esterilizado de 4 años";
  const experiencia =
    "He tenido perros toda mi vida, actualmente solo tengo un gato";
  const mensaje =
    "Me encantaria darle un hogar a Luna. Tengo espacio suficiente y mucho amor para dar. Trabajo desde casa asi que podria darle toda la atencion que necesita.";
  const seguimiento = true;

  const [activeTab, setActiveTab] = useState<"current" | "proposed">(
    "current"
  );

  // This is what the server ACTUALLY sends right now (plain HTML, no wrapper)
  const currentEmailHtml = `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:24px; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
      <h2>Nueva solicitud de adopcion en AdoptaMe</h2>
      <p>Alguien quiere adoptar a <strong>${animalNombre || animalId}</strong>.</p>
      <h3>Datos del interesado</h3>
      <ul>
        <li><strong>Nombre:</strong> ${nombre}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Telefono:</strong> ${telefono}</li>
        ${tipoDocumento && numeroDocumento ? `<li><strong>Documento:</strong> ${tipoDocumento} ${numeroDocumento}</li>` : ""}
        <li><strong>Ubicacion:</strong> ${distrito}, ${provincia}, ${departamento}</li>
        ${linkedin ? `<li><strong>LinkedIn:</strong> <a href="${linkedin}">${linkedin}</a></li>` : ""}
        ${facebook ? `<li><strong>Facebook:</strong> ${facebook}</li>` : ""}
        ${instagram ? `<li><strong>Instagram:</strong> @${instagram.replace("@", "")}</li>` : ""}
      </ul>
      <h3>Situacion del hogar</h3>
      <ul>
        <li><strong>Vivienda:</strong> ${vivienda || "No especificado"}</li>
        <li><strong>Otras mascotas:</strong> ${otrasMascotas || "No especificado"}</li>
        <li><strong>Experiencia previa:</strong> ${experiencia || "No especificado"}</li>
      </ul>
      <p><strong>Por que quiere adoptar:</strong></p>
      <blockquote style="border-left: 3px solid #E2664A; padding-left: 12px; color: #333;">${mensaje}</blockquote>
      <h3>Compromisos</h3>
      <ul>
        <li><strong>Seguimiento post-adopcion:</strong> ${seguimiento ? "✅ Aceptado" : "❌ No aceptado"}</li>
      </ul>
      <p>Revisa la solicitud en el panel de administracion de AdoptaMe.</p>
</body>
</html>`;

  // This is the proposed branded version
  const proposedEmailHtml = `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:0; background-color:#FFFAF7; font-family:'Work Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFFAF7; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#FFFFFF; border-radius:16px; overflow:hidden; border:1px solid rgba(226,102,74,0.15);">
          <tr>
            <td style="background-color:#E2664A; padding:24px 40px; text-align:center;">
              <h1 style="margin:0; color:#FDF7F3; font-size:24px; font-weight:700;">Nueva Solicitud de Adopcion</h1>
              <p style="margin:6px 0 0; color:rgba(253,247,243,0.85); font-size:13px;">AdoptaMe &mdash; Panel de Administracion</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 40px;">
              <p style="margin:0 0 20px; color:#1A1A2E; font-size:15px; line-height:1.6;">
                Alguien quiere adoptar a <strong>${animalNombre || animalId}</strong>.
              </p>

              <h3 style="margin:0 0 12px; color:#E2664A; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Datos del interesado</h3>
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FEF2ED; border-radius:12px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <ul style="margin:0; padding-left:18px; color:#1A1A2E; font-size:14px; line-height:2.2; list-style:none;">
                      <li><strong>Nombre:</strong> ${nombre}</li>
                      <li><strong>Email:</strong> ${email}</li>
                      <li><strong>Telefono:</strong> ${telefono}</li>
                      ${tipoDocumento && numeroDocumento ? `<li><strong>Documento:</strong> ${tipoDocumento} ${numeroDocumento}</li>` : ""}
                      <li><strong>Ubicacion:</strong> ${distrito}, ${provincia}, ${departamento}</li>
                      ${linkedin ? `<li><strong>LinkedIn:</strong> <a href="${linkedin}" style="color:#E2664A;">${linkedin}</a></li>` : ""}
                      ${facebook ? `<li><strong>Facebook:</strong> ${facebook}</li>` : ""}
                      ${instagram ? `<li><strong>Instagram:</strong> @${instagram.replace("@", "")}</li>` : ""}
                    </ul>
                  </td>
                </tr>
              </table>

              <h3 style="margin:0 0 12px; color:#E2664A; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Situacion del hogar</h3>
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FEF2ED; border-radius:12px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <ul style="margin:0; padding-left:18px; color:#1A1A2E; font-size:14px; line-height:2.2; list-style:none;">
                      <li><strong>Vivienda:</strong> ${vivienda || "No especificado"}</li>
                      <li><strong>Otras mascotas:</strong> ${otrasMascotas || "No especificado"}</li>
                      <li><strong>Experiencia previa:</strong> ${experiencia || "No especificado"}</li>
                    </ul>
                  </td>
                </tr>
              </table>

              <h3 style="margin:0 0 12px; color:#E2664A; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Por que quiere adoptar</h3>
              <blockquote style="margin:0 0 24px; border-left:3px solid #E2664A; padding:12px 16px; color:#1A1A2E; font-size:14px; line-height:1.7; background-color:#FEF2ED; border-radius:0 12px 12px 0;">
                ${mensaje}
              </blockquote>

              <h3 style="margin:0 0 12px; color:#E2664A; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Compromisos</h3>
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FEF2ED; border-radius:12px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <ul style="margin:0; padding-left:18px; color:#1A1A2E; font-size:14px; line-height:2.2; list-style:none;">
                      <li><strong>Seguimiento post-adopcion:</strong> ${seguimiento ? "✅ Aceptado" : "❌ No aceptado"}</li>
                    </ul>
                  </td>
                </tr>
              </table>

              <p style="margin:0; color:#7C6E64; font-size:14px; line-height:1.6;">
                Revisa la solicitud en el <strong>panel de administracion</strong> de AdoptaMe.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 40px; border-top:1px solid rgba(226,102,74,0.15); text-align:center;">
              <p style="margin:0; color:#D5CBC3; font-size:12px;">
                AdoptaMe &mdash; adoptame.pe &mdash; Lima, Peru
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const tabs = [
    { key: "current" as const, label: "Actual (servidor)" },
    { key: "proposed" as const, label: "Propuesta (mejorado)" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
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
            Email de notificacion al admin
          </h1>
          <p
            className="text-muted-foreground mt-1"
            style={{ fontSize: "0.875rem" }}
          >
            Compara el email actual que envia el servidor con la version
            mejorada propuesta.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4 p-1 bg-light-coral-tint rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontSize: "0.8125rem", fontWeight: 500 }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Status badge */}
        <div className="mb-4">
          {activeTab === "current" ? (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-coral-tint text-primary"
              style={{ fontSize: "0.75rem", fontWeight: 500 }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#EF4444" }}
              />
              Este es el email que se envia actualmente — sin estilo
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-coral-tint text-primary"
              style={{ fontSize: "0.75rem", fontWeight: 500 }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#22C55E" }}
              />
              Version propuesta con branding de AdoptaMe
            </span>
          )}
        </div>

        <div
          className="rounded-2xl overflow-hidden border border-border"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
        >
          <iframe
            srcDoc={
              activeTab === "current" ? currentEmailHtml : proposedEmailHtml
            }
            title="Preview del email al admin"
            className="w-full border-0"
            style={{ height: activeTab === "current" ? "780px" : "950px" }}
          />
        </div>
      </div>
    </div>
  );
}
