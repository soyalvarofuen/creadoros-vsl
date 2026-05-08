import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata = { title: "Política de Privacidad — Creador OS" };

export default function PrivacidadPage() {
  return (
    <LegalLayout title="Política de Privacidad y Protección de Datos">
      <section>
        <p className="text-brand-muted leading-relaxed">
          CREADOR O.S se compromete a adoptar las medidas técnicas y organizativas necesarias, según el nivel de seguridad adecuado al riesgo de los datos recogidos.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Leyes que incorpora esta política de privacidad</h2>
        <p className="text-brand-muted mb-3">Esta política de privacidad está adaptada a la normativa española y europea vigente:</p>
        <ul className="list-disc list-inside flex flex-col gap-1 text-brand-muted text-sm">
          <li>Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo (RGPD)</li>
          <li>Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales</li>
          <li>Real Decreto 1720/2007, de 21 de diciembre, por el que se aprueba el Reglamento de desarrollo de la LOPD</li>
          <li>Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico</li>
        </ul>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Identidad del responsable del tratamiento</h2>
        <div className="text-brand-muted text-sm flex flex-col gap-1">
          <p><strong className="text-brand-text">Responsable:</strong> Alvaro Nicolás Fuentes Rodríguez — NIF: 73264762X</p>
          <p><strong className="text-brand-text">Dirección:</strong> Paseo de la Castellana 222 3º Izq, CP 28046, Madrid</p>
          <p><strong className="text-brand-text">Teléfono:</strong> +34 649 388 578</p>
          <p><strong className="text-brand-text">Email:</strong> <a href="mailto:alvaro.fuentes@opendeusto.es" className="text-brand-blue hover:text-brand-orange transition">alvaro.fuentes@opendeusto.es</a></p>
        </div>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Principios aplicables al tratamiento</h2>
        <ul className="list-disc list-inside flex flex-col gap-2 text-brand-muted text-sm">
          <li><strong className="text-brand-text">Licitud, lealtad y transparencia:</strong> consentimiento del usuario con información clara sobre las finalidades.</li>
          <li><strong className="text-brand-text">Limitación de la finalidad:</strong> datos recogidos con fines determinados, explícitos y legítimos.</li>
          <li><strong className="text-brand-text">Minimización de datos:</strong> solo los estrictamente necesarios.</li>
          <li><strong className="text-brand-text">Exactitud:</strong> los datos deben ser precisos y estar actualizados.</li>
          <li><strong className="text-brand-text">Limitación del plazo de conservación:</strong> solo el tiempo necesario.</li>
          <li><strong className="text-brand-text">Integridad y confidencialidad:</strong> tratamiento seguro y confidencial.</li>
          <li><strong className="text-brand-text">Responsabilidad proactiva:</strong> el responsable garantiza el cumplimiento.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Base legal para el tratamiento</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          La base legal es el consentimiento del usuario. CREADOR O.S obtiene el consentimiento expreso y verificable del usuario para fines específicos. El usuario puede retirar su consentimiento en cualquier momento, de forma tan sencilla como lo otorgó.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Fines del tratamiento</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Los datos se recogen para facilitar compromisos, mantener la relación con el usuario, responder consultas, personalización comercial, operaciones, estadísticas, extracción de marketing, almacenamiento y mejora de contenidos, calidad y navegación.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Períodos de retención</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Los datos se conservan durante el mínimo necesario o hasta que el usuario solicite su supresión. Se informa al usuario sobre los plazos de conservación en el momento de recogida.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Derechos del usuario</h2>
        <ul className="list-disc list-inside flex flex-col gap-2 text-brand-muted text-sm">
          <li><strong className="text-brand-text">Acceso:</strong> confirmación de si se tratan sus datos y qué datos son.</li>
          <li><strong className="text-brand-text">Rectificación:</strong> modificación de datos inexactos o incompletos.</li>
          <li><strong className="text-brand-text">Supresión ("derecho al olvido"):</strong> eliminación cuando ya no sean necesarios.</li>
          <li><strong className="text-brand-text">Limitación del tratamiento:</strong> limitar el uso de sus datos en determinados casos.</li>
          <li><strong className="text-brand-text">Portabilidad:</strong> recibir sus datos en formato estructurado y legible.</li>
          <li><strong className="text-brand-text">Oposición:</strong> solicitar el cese del tratamiento.</li>
          <li><strong className="text-brand-text">No a decisiones automatizadas:</strong> no ser objeto de decisiones basadas exclusivamente en tratamiento automatizado.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Ejercicio de derechos</h2>
        <p className="text-brand-muted text-sm leading-relaxed mb-2">
          El usuario puede ejercer sus derechos enviando comunicación escrita al responsable indicando "RGPD-https://creadoros.com/":
        </p>
        <div className="text-brand-muted text-sm flex flex-col gap-1">
          <p><strong className="text-brand-text">Dirección:</strong> Paseo de la Castellana 222 3º Izq, CP 28046, Madrid</p>
          <p><strong className="text-brand-text">Email:</strong> <a href="mailto:alvaro.fuentes@opendeusto.es" className="text-brand-blue hover:text-brand-orange transition">alvaro.fuentes@opendeusto.es</a></p>
        </div>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Reclamaciones ante la autoridad de control</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Si el usuario considera que el tratamiento de sus datos vulnera la normativa, puede interponer una reclamación ante la Agencia Española de Protección de Datos:{" "}
          <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:text-brand-orange transition">www.aepd.es</a>.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">II. Aceptación y cambios en esta política</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          El usuario debe leer y aceptar esta Política de Privacidad para que el tratamiento de datos sea lícito. El uso del sitio web implica su aceptación. CREADOR O.S se reserva el derecho a modificar esta política según su criterio o por cambios legislativos. Se recomienda consultarla periódicamente.
        </p>
        <p className="text-brand-muted text-sm mt-3">
          Esta Política fue actualizada para adaptarse al Reglamento (UE) 2016/679 y a la Ley Orgánica 3/2018.
        </p>
      </section>
    </LegalLayout>
  );
}
