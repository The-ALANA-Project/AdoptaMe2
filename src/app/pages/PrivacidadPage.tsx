import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { SEO } from "../components/SEO";

export function PrivacidadPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <SEO
        title="Politica de Privacidad"
        description="Conoce como AdoptaMe protege tu informacion personal. No creamos cuentas, no usamos cookies de rastreo."
        path="/privacidad"
      />
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground no-underline mb-8"
        style={{ fontSize: "0.875rem" }}
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>

      <h1 className="mb-2" style={{ fontSize: "2rem", fontWeight: 600 }}>
        Politica de Privacidad
      </h1>
      <p className="text-muted-foreground mb-10" style={{ fontSize: "0.875rem" }}>
        Ultima actualizacion: 4 de marzo de 2026
      </p>

      <div className="space-y-8 text-foreground" style={{ fontSize: "0.9375rem", lineHeight: 1.8 }}>
        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            1. Informacion que recopilamos
          </h2>
          <p className="text-muted-foreground mb-3">
            AdoptaMe recopila unicamente la informacion que proporcionas voluntariamente al usar la
            plataforma. No creamos cuentas de usuario ni rastreamos tu actividad. Los datos que podemos
            recibir incluyen:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">Al enviar un animal:</strong> nombre del cuidador, correo electronico,
              numero de WhatsApp, cuenta de Instagram y datos del animal (nombre, especie, raza, edad,
              ubicacion, fotos, estado de salud).
            </li>
            <li>
              <strong className="text-foreground">Al solicitar una adopcion:</strong> nombre del interesado, correo
              electronico, telefono y mensaje de presentacion.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            2. Como usamos tu informacion
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">Datos del rescatista:</strong> el nombre y la cuenta de Instagram
              se muestran publicamente en el perfil del animal para dar contexto sobre quien cuida al
              animal. El correo y WhatsApp nunca se muestran publicamente; solo se comparten con
              adoptantes aprobados por el equipo.
            </li>
            <li>
              <strong className="text-foreground">Datos del adoptante:</strong> se utilizan exclusivamente para evaluar
              la solicitud de adopcion y, si es aprobada, para conectar al adoptante con el rescatista.
            </li>
            <li>
              <strong className="text-foreground">Notificaciones:</strong> enviamos notificaciones por correo electronico
              al equipo de AdoptaMe cuando se recibe un nuevo envio de animal o una solicitud de adopcion,
              para agilizar la revision.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            3. Almacenamiento y seguridad
          </h2>
          <p className="text-muted-foreground">
            Los datos se almacenan en servidores seguros proporcionados por Supabase, con cifrado en
            transito y en reposo. Las imagenes se almacenan en IPFS a traves de Pinata y en Supabase
            Storage. Implementamos medidas de seguridad razonables para proteger tu informacion, pero
            ninguna transmision por Internet es 100% segura.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            4. Comparticion de datos
          </h2>
          <p className="text-muted-foreground">
            No vendemos, alquilamos ni compartimos tu informacion personal con terceros con fines
            comerciales. Solo compartimos datos de contacto entre rescatistas y adoptantes cuando una
            solicitud de adopcion ha sido aprobada por el equipo de AdoptaMe. La informacion publica
            (nombre del cuidador e Instagram) es visible para todos los visitantes de la plataforma.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            5. Cookies y rastreo
          </h2>
          <p className="text-muted-foreground">
            AdoptaMe no utiliza cookies de rastreo, publicidad ni analitica de terceros. No realizamos
            seguimiento de tu comportamiento ni creamos perfiles de navegacion.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            6. Tus derechos
          </h2>
          <p className="text-muted-foreground mb-3">
            Tienes derecho a:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>Solicitar la eliminacion de tus datos personales o de un animal que hayas publicado.</li>
            <li>Solicitar la correccion de informacion inexacta.</li>
            <li>Conocer que datos tuyos tenemos almacenados.</li>
          </ul>
          <p className="text-muted-foreground mt-3">
            Para ejercer cualquiera de estos derechos, contactanos a traves de nuestra{" "}
            <Link to="/sobre-mi" className="text-primary hover:text-primary/80 no-underline">
              pagina de contacto
            </Link>.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            7. Menores de edad
          </h2>
          <p className="text-muted-foreground">
            AdoptaMe no esta disenada para ser utilizada por menores de 18 anos sin supervision de un
            adulto. No recopilamos intencionalmente informacion de menores. Si eres menor de edad,
            te pedimos que un padre o tutor supervise el uso de la plataforma.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            8. Cambios a esta politica
          </h2>
          <p className="text-muted-foreground">
            Podemos actualizar esta politica de privacidad periodicamente. Cualquier cambio sera
            publicado en esta pagina con la fecha de actualizacion correspondiente. Te recomendamos
            revisarla de vez en cuando.
          </p>
        </section>
      </div>
    </div>
  );
}