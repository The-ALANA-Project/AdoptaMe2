import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { SEO } from "../components/SEO";

export function TerminosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <SEO
        title="Terminos de Uso"
        description="Terminos y condiciones de uso de AdoptaMe, plataforma comunitaria de adopcion animal en Peru."
        path="/terminos"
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
        Terminos de Uso
      </h1>
      <p className="text-muted-foreground mb-10" style={{ fontSize: "0.875rem" }}>
        Ultima actualizacion: 4 de marzo de 2026
      </p>

      <div className="space-y-8 text-foreground" style={{ fontSize: "0.9375rem", lineHeight: 1.8 }}>
        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            1. Aceptacion de los terminos
          </h2>
          <p className="text-muted-foreground">
            Al acceder y utilizar la plataforma AdoptaMe (adoptame.pe), aceptas estos terminos de uso
            en su totalidad. Si no estas de acuerdo con alguna parte de estos terminos, te pedimos que
            no utilices la plataforma. AdoptaMe es un proyecto comunitario sin fines de lucro que busca
            conectar animales en situacion de abandono con familias adoptantes en Peru.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            2. Descripcion del servicio
          </h2>
          <p className="text-muted-foreground">
            AdoptaMe es una plataforma intermediaria que facilita la conexion entre rescatistas o
            cuidadores temporales de animales y personas interesadas en adoptar. No somos un refugio ni
            albergue. No tenemos custodia legal de los animales publicados. La plataforma permite:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1.5 text-muted-foreground">
            <li>Publicar perfiles de animales en busca de hogar, sujeto a aprobacion del equipo.</li>
            <li>Explorar animales disponibles para adopcion.</li>
            <li>Enviar solicitudes de adopcion que son revisadas antes de conectar a las partes.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            3. Envio de animales
          </h2>
          <p className="text-muted-foreground">
            Cualquier persona puede enviar un animal para publicacion a traves del formulario de envio.
            Todos los envios son revisados y aprobados o rechazados por el equipo de AdoptaMe. Al enviar
            un animal, declaras que:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1.5 text-muted-foreground">
            <li>La informacion proporcionada es veraz y completa.</li>
            <li>Tienes conocimiento directo del estado del animal o eres su cuidador.</li>
            <li>Las fotos corresponden al animal descrito y no infringen derechos de terceros.</li>
            <li>Consientes que tu nombre y redes sociales sean visibles en el perfil del animal.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            4. Solicitudes de adopcion
          </h2>
          <p className="text-muted-foreground">
            Las solicitudes de adopcion son revisadas por el equipo de AdoptaMe antes de conectar al
            interesado con el rescatista. No garantizamos que toda solicitud resulte en una adopcion
            exitosa. El rescatista tiene la decision final sobre a quien confiar el animal. AdoptaMe no
            cobra ningun monto por el uso de la plataforma ni por las adopciones facilitadas.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            5. Responsabilidades del usuario
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>No publicar informacion falsa, enganosa o que incite al maltrato animal.</li>
            <li>No utilizar la plataforma con fines comerciales, de cria o venta de animales.</li>
            <li>Tratar con respeto a rescatistas, adoptantes y al equipo de AdoptaMe.</li>
            <li>Reportar cualquier contenido inapropiado o sospechoso.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            6. Limitacion de responsabilidad
          </h2>
          <p className="text-muted-foreground">
            AdoptaMe actua unicamente como intermediario. No somos responsables por el estado de salud
            de los animales, la veracidad de la informacion proporcionada por terceros, ni por el
            resultado de las adopciones. Recomendamos a los adoptantes verificar la informacion del
            animal y realizar una visita previa antes de formalizar cualquier adopcion.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            7. Contenido y propiedad intelectual
          </h2>
          <p className="text-muted-foreground">
            Las fotos e informacion de los animales son proporcionadas por los rescatistas y cuidadores.
            El diseno, codigo y marca de AdoptaMe son propiedad del proyecto. Al subir contenido a la
            plataforma, otorgas a AdoptaMe una licencia no exclusiva para usar, mostrar y compartir
            dicho contenido con el fin de facilitar la adopcion del animal.
          </p>
        </section>

        <section>
          <h2 className="mb-3" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            8. Modificaciones
          </h2>
          <p className="text-muted-foreground">
            Nos reservamos el derecho de modificar estos terminos en cualquier momento. Los cambios
            entraran en vigor al ser publicados en esta pagina. El uso continuado de la plataforma
            despues de cualquier modificacion constituye la aceptacion de los nuevos terminos.
          </p>
        </section>
      </div>
    </div>
  );
}