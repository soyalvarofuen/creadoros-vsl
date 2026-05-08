import { LegalLayout } from "@/components/LegalLayout";

export const metadata = { title: "Aviso Legal — Creador OS" };

export default function LegalPage() {
  return (
    <LegalLayout title="Aviso Legal">
      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">I. Información General</h2>
        <p className="text-brand-muted text-sm leading-relaxed mb-3">
          El sitio web <strong className="text-brand-text">https://creadoros.com/</strong> es propiedad de:
        </p>
        <div className="text-brand-muted text-sm flex flex-col gap-1">
          <p><strong className="text-brand-text">Titular:</strong> Alvaro Nicolás Fuentes Rodríguez</p>
          <p><strong className="text-brand-text">NIF:</strong> 73264762X</p>
          <p><strong className="text-brand-text">Dirección:</strong> Paseo de la Castellana 222 3º Izq, CP 28046, Madrid</p>
          <p><strong className="text-brand-text">Teléfono:</strong> +34 649 388 578</p>
          <p><strong className="text-brand-text">Email:</strong> <a href="mailto:alvaro.fuentes@opendeusto.es" className="text-brand-blue hover:text-brand-orange transition">alvaro.fuentes@opendeusto.es</a></p>
        </div>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">II. Términos y Condiciones Generales de Uso</h2>
        <h3 className="text-brand-text font-semibold mb-2">Objeto del sitio web</h3>
        <p className="text-brand-muted text-sm leading-relaxed mb-3">
          El presente documento establece las condiciones que regulan el acceso y uso del sitio web. CREADOR O.S se reserva el derecho a modificar en cualquier momento la presentación, configuración y contenidos, así como a interrumpir o cancelar el acceso.
        </p>
        <p className="text-brand-muted text-sm leading-relaxed">
          El acceso al sitio web es generalmente gratuito (sin perjuicio del coste de conexión a través de la red de telecomunicaciones del usuario). Algunos contenidos o servicios pueden requerir suscripción o registro previo.
        </p>

        <h3 className="text-brand-text font-semibold mt-4 mb-2">El usuario</h3>
        <p className="text-brand-muted text-sm leading-relaxed">
          La navegación y uso del sitio web atribuyen la condición de usuario. El usuario se compromete a hacer un uso del sitio web de forma lícita y responsable, proporcionando información veraz en los formularios de registro. Debe notificar de inmediato cualquier brecha de seguridad que afecte a sus credenciales.
        </p>
        <p className="text-brand-muted text-sm leading-relaxed mt-2">
          Los usuarios deben ser mayores de edad y contar con suficiente capacidad legal. El sitio está dirigido principalmente a residentes en España.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">III. Exclusión de Garantías y Responsabilidad</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          CREADOR O.S no garantiza la continuidad, disponibilidad ni utilidad del sitio web. No será responsable de daños derivados del acceso, navegación o uso, ni de fallos en el sistema de telecomunicaciones. El usuario asume los riesgos derivados del uso de internet.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">IV. Política de Enlaces</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          El sitio web puede contener enlaces a sitios de terceros. Dichos enlaces se facilitan únicamente a efectos informativos y no constituyen recomendación alguna. CREADOR O.S no revisa, controla, aprueba ni hace propios los productos, servicios o contenidos de los sitios enlazados.
        </p>
        <p className="text-brand-muted text-sm leading-relaxed mt-2">
          Queda prohibida la reproducción total o parcial de los contenidos del sitio sin autorización expresa. Los hipervínculos al sitio no implican relación alguna entre CREADOR O.S y el propietario del sitio enlazante.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">V. Propiedad Intelectual e Industrial</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          CREADOR O.S es titular de todos los derechos de propiedad intelectual e industrial del sitio web y de sus elementos (imágenes, audio, vídeo, software, textos, logos, diseño, etc.). Todos los derechos están reservados.
        </p>
        <p className="text-brand-muted text-sm leading-relaxed mt-2">
          Queda expresamente prohibida la reproducción, distribución y comunicación pública de los contenidos del sitio web con fines comerciales sin autorización expresa. El usuario podrá visualizar, imprimir, copiar y almacenar elementos del sitio para uso estrictamente personal.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">VI. Acciones Legales, Legislación y Jurisdicción</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          CREADOR O.S se reserva el derecho a ejercer las acciones civiles o penales que considere oportunas por el uso indebido del sitio web. La relación entre el usuario y el prestador se regirá por la legislación española. Las controversias se someterán a los juzgados y tribunales ordinarios españoles.
        </p>
      </section>
    </LegalLayout>
  );
}
