import { LegalLayout } from "@/components/LegalLayout";

export const metadata = { title: "Política de Cookies — Creador OS" };

export default function CookiesPage() {
  return (
    <LegalLayout title="Política de Cookies">
      <section>
        <p className="text-brand-muted leading-relaxed">
          El acceso a este sitio web puede implicar la utilización de cookies. Las cookies son pequeñas cantidades de información que se almacenan en el navegador utilizado por cada usuario para que el servidor recuerde cierta información que posteriormente podrá utilizar.
        </p>
        <p className="text-brand-muted leading-relaxed mt-3">
          Esta información permite identificar al usuario cada vez que inicia sesión y, además, mejorar la calidad y ofrecer un mejor uso del sitio web. Las cookies son automáticas y no dañan el equipo ni el navegador del usuario.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">¿Qué información almacena una cookie?</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Las cookies no suelen almacenar información sensible sobre el usuario. La información que guardan es de carácter técnico, preferencias personales, personalización de contenidos, etc. El servidor web no asocia datos personales con las cookies salvo que el propio usuario así lo decida y haya iniciado sesión en su perfil.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">¿Qué tipo de cookies utiliza este sitio web?</h2>
        <div className="flex flex-col gap-3 text-sm">
          {[
            { tipo: "Cookies técnicas", desc: "Son aquellas necesarias para la navegación y el buen funcionamiento del sitio web. Permiten controlar el tráfico, identificar la sesión, acceder a áreas restringidas, realizar el proceso de compra, gestionar el pago, etc." },
            { tipo: "Cookies de personalización", desc: "Permiten al usuario acceder al servicio con algunas características de carácter general predefinidas en función de una serie de criterios en el terminal del usuario (idioma, tipo de navegador, configuración regional, etc.)." },
            { tipo: "Cookies de análisis", desc: "Permiten cuantificar el número de usuarios y así realizar la medición y análisis estadístico de la utilización que hacen los usuarios del servicio ofertado." },
          ].map((c) => (
            <div key={c.tipo} className="glass-card p-4">
              <p className="text-brand-text font-semibold mb-1">{c.tipo}</p>
              <p className="text-brand-muted text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Cookies y datos personales</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          Las cookies que identifican a una persona concreta se consideran datos personales. Por lo tanto, a las mismas les será de aplicación la Política de Privacidad descrita en este sitio web. En este sentido, para la utilización de las mismas será necesario el consentimiento del usuario, que será revocable en cualquier momento.
        </p>
      </section>

      <section>
        <h2 className="text-brand-text font-bold text-lg mb-3">Deshabilitar, rechazar y eliminar cookies</h2>
        <p className="text-brand-muted text-sm leading-relaxed">
          El usuario puede deshabilitar, rechazar y eliminar las cookies —total o parcialmente— instaladas en su dispositivo mediante la configuración de su navegador (entre los que se encuentran, por ejemplo, Chrome, Firefox, Safari, Explorer). En este sentido, los procedimientos para rechazar y eliminar las cookies pueden diferir de un navegador a otro.
        </p>
        <p className="text-brand-muted text-sm leading-relaxed mt-3">
          Si el usuario rechaza el uso de cookies, podrá seguir usando el sitio web, aunque el uso de algunos de sus servicios podrá ser limitado y por tanto la experiencia del usuario menos satisfactoria.
        </p>
      </section>
    </LegalLayout>
  );
}
