import { LegalLayout } from "@/components/LegalLayout";

export const metadata = { title: "Términos y Condiciones — Creador OS" };

export default function TerminosPage() {
  return (
    <LegalLayout title="Términos y Condiciones">
      <p className="text-brand-muted text-sm mb-8">Última actualización: mayo 2025</p>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">1. Objeto</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Estas condiciones regulan el acceso y uso de la página web de Creador OS, así como la contratación de los servicios de consultoría y acompañamiento ofrecidos.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">2. Servicios</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Creador OS ofrece servicios de consultoría estratégica, implementación de sistemas de adquisición de clientes y acompañamiento para negocios digitales. Las condiciones específicas de cada servicio se detallan en la propuesta comercial personalizada entregada al cliente.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">3. Resultados</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Los resultados mostrados en esta página son casos reales de clientes, pero no garantizan resultados idénticos. Los resultados dependen del esfuerzo, situación de partida y correcta implementación del sistema por parte de cada cliente.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">4. Propiedad intelectual</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Todo el contenido de esta web (textos, diseños, metodologías) es propiedad de Creador OS y está protegido por las leyes de propiedad intelectual. Queda prohibida su reproducción sin autorización expresa.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">5. Limitación de responsabilidad</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Creador OS no será responsable de daños indirectos, pérdida de beneficios o cualquier otro daño derivado del uso o imposibilidad de uso de los servicios, más allá de lo estrictamente establecido en el contrato de servicio suscrito con el cliente.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">6. Legislación aplicable</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Madrid, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">7. Contacto</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Para cualquier consulta sobre estos términos:{" "}
          <a href="mailto:alvaro.fuentes@opendeusto.es" className="text-brand-blue hover:text-brand-orange transition">
            alvaro.fuentes@opendeusto.es
          </a>
        </p>
      </section>
    </LegalLayout>
  );
}
