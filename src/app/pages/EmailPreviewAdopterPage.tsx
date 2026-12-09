export function EmailPreviewAdopterPage() {
  const nombre = "María García";
  const animalNombre = "Luna";

  const emailHtml = `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8" /></head>
<body style="margin:0; padding:0; background-color:#FFFAF7; font-family:'Work Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFFAF7; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; background-color:#FFFFFF; border-radius:16px; overflow:hidden; border:1px solid rgba(226,102,74,0.15);">
          <!-- Header -->
          <tr>
            <td style="background-color:#E2664A; padding:32px 40px; text-align:center;">
              <h1 style="margin:0; color:#FDF7F3; font-size:28px; font-weight:700; letter-spacing:-0.5px;">AdoptaMe</h1>
              <p style="margin:8px 0 0; color:rgba(253,247,243,0.85); font-size:14px; font-weight:400;">Plataforma comunitaria de adopcion animal</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 8px; color:#1A1A2E; font-size:22px; font-weight:600;">Hola ${nombre}!</h2>
              <p style="margin:0 0 24px; color:#7C6E64; font-size:15px; line-height:1.7;">
                Recibimos tu solicitud de adopcion para <strong style="color:#1A1A2E;">${animalNombre}</strong>. Nos alegra mucho tu interes en darle un hogar.
              </p>

              <!-- Info card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FEF2ED; border-radius:12px; margin-bottom:24px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px; color:#E2664A; font-size:14px; font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Que sigue?</p>
                    <ol style="margin:0; padding-left:20px; color:#1A1A2E; font-size:14px; line-height:2;">
                      <li>Nuestro equipo revisara tu solicitud</li>
                      <li>Evaluaremos la compatibilidad con ${animalNombre}</li>
                      <li>Te contactaremos para coordinar los siguientes pasos</li>
                    </ol>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 24px; color:#7C6E64; font-size:14px; line-height:1.7;">
                Este proceso puede tomar unos dias. Mientras tanto, si tienes alguna pregunta, puedes responder directamente a este correo.
              </p>

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="https://adoptame.pe/animales" style="display:inline-block; background-color:#E2664A; color:#FDF7F3; text-decoration:none; padding:14px 32px; border-radius:12px; font-size:15px; font-weight:500;">
                      Conoce mas animales en adopcion
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Social Crawler Image -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="https://adoptame.pe" style="text-decoration:none;">
                      <img src="https://teal-united-parrot-418.mypinata.cloud/ipfs/bafybeihscx6ivorazotnxpzv3gaz2p3a3fdnbs2x6lss6vpp5kmfa3tdai/AdoptaMe%20Social%20Crawler.png" alt="AdoptaMe — Adopta un animal en Peru" width="480" style="width:100%; max-width:480px; height:auto; border-radius:12px; display:block;" />
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px; border-top:1px solid rgba(226,102,74,0.15); text-align:center;">
              <p style="margin:0 0 4px; color:#7C6E64; font-size:12px;">
                Gracias por elegir adoptar y no comprar.
              </p>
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
            Email de confirmacion al adoptante
          </h1>
          <p
            className="text-muted-foreground mt-1"
            style={{ fontSize: "0.875rem" }}
          >
            Este es el correo que recibe la persona interesada despues de enviar
            su solicitud de adopcion.
          </p>
        </div>

        <div
          className="rounded-2xl overflow-hidden border border-border"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
        >
          <iframe
            srcDoc={emailHtml}
            title="Preview del email al adoptante"
            className="w-full border-0"
            style={{ height: "1050px" }}
          />
        </div>
      </div>
    </div>
  );
}