import { LegalLayout } from "@/components/LegalLayout";

export const metadata = { title: "Accesibilidad — Creador OS" };

export default function AccesibilidadPage() {
  return (
    <LegalLayout title="Declaración de Accesibilidad">
      <section>
        <p className="text-brand-muted leading-relaxed">
          El titular de este sitio web se compromete a hacer accesible este sitio web de conformidad con el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, que transpone la Directiva (UE) 2016/2102 del Parlamento Europeo y del Consejo.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Situación de cumplimiento</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Este sitio web es <strong className="text-brand-text">parcialmente conforme</strong> con el Real Decreto 1112/2018 debido a las excepciones y falta de conformidad de los aspectos que se indican a continuación.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Contenido no accesible</h2>
        <p className="text-brand-muted text-sm mb-3">El contenido que se relaciona a continuación no es accesible por los siguientes motivos:</p>
        <ul className="list-disc list-inside flex flex-col gap-2 text-brand-muted text-sm">
          <li>Etiquetado de imágenes y texto alternativo genérico (requisito 9.1.1.1 de la norma UNE-EN 301549:2019)</li>
          <li>Es posible que algunos vídeos grabados no contengan subtítulos (requisito 9.1.2.2)</li>
          <li>Es posible que algunos vídeos pregrabados no contengan audiodescripción o alternativa en medios de comunicación (requisitos 9.1.2.5 y 9.1.2.3)</li>
          <li>Información, estructura y relaciones no determinadas por programa (requisito 9.1.3.1)</li>
          <li>Uso del color como único medio de comunicación visual en determinadas páginas (requisito 9.1.4.1)</li>
          <li>Atributos e identificadores duplicados (requisito 9.4.1.1)</li>
          <li>Componentes de la interfaz de usuario que no siguen las pautas de accesibilidad (requisito 9.4.1.2)</li>
          <li>Campos de entrada de formularios sin propósito identificado (requisito 9.1.3.5)</li>
          <li>Contraste de texto que puede ser inferior a 4,5:1 en determinadas áreas (requisito 9.1.4.3)</li>
          <li>Componentes de la interfaz de usuario con contraste inferior a 3:1 (requisito 9.1.4.11)</li>
          <li>Ausencia de notificaciones de error en la entrada de datos (requisito 9.3.3.3)</li>
          <li>Mensajes de estado sin determinación programática (requisito 9.4.1.3)</li>
        </ul>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Carga desproporcionada</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Los documentos PDF y de ofimática publicados antes del 20 de septiembre de 2018 pueden no cumplir en su totalidad todos los requisitos de accesibilidad.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Observaciones y datos de contacto</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Puede realizar comunicaciones sobre requisitos de accesibilidad, informar de posibles incumplimientos, dificultades de acceso o sugerencias a través del email:{" "}
          <a href="mailto:alvaro.fuentes@opendeusto.es" className="text-brand-blue hover:text-brand-orange transition">
            alvaro.fuentes@opendeusto.es
          </a>
        </p>
      </section>
    </LegalLayout>
  );
}
