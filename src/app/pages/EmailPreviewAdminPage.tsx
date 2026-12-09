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
  const experiencia = "He tenido perros toda mi vida, actualmente solo tengo un gato";
  const mensaje =
    "Me encantaria darle un hogar a Luna. Tengo espacio suficiente y mucho amor para dar. Trabajo desde casa asi que podria darle toda la atencion que necesita.";
  const seguimiento = true;

  const emailHtml = `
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
            Este es el correo que recibe el administrador cuando alguien envia
            una solicitud de adopcion.
          </p>
        </div>

        <div
          className="rounded-2xl overflow-hidden border border-border"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
        >
          <iframe
            srcDoc={emailHtml}
            title="Preview del email al admin"
            className="w-full border-0"
            style={{ height: "950px" }}
          />
        </div>
      </div>
    </div>
  );
}
