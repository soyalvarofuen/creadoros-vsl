"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LOOM_ID = "4cb249cfbe1540f8a6aaf32089df0405";
const YOUTUBE_ID = "3_eiqOx91EE";

const RESULT_IMAGES = [
  { src: "/ty-result1.png", alt: "Resultado cliente - dashboard ventas" },
  { src: "/ty-msg1.jpg",    alt: "Mensaje cliente - resultados" },
  { src: "/ty-msg2.png",    alt: "Mensaje cliente - crecimiento" },
  { src: "/ty-msg3.png",    alt: "Mensaje cliente - ventas" },
  { src: "/ty-result2.jpg", alt: "Resultado cliente - estadísticas" },
  { src: "/ty-pedro.jpg",   alt: "Pedro Buerbaum - resultado" },
  { src: "/ty-rebeca.webp", alt: "Rebeca Jiménez - resultado" },
  { src: "/ty-result3.jpg", alt: "Resultado cliente - métricas" },
  { src: "/ty-venta.jpg",   alt: "Cierre de venta - resultado" },
];

export default function ThankYouPage() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="min-h-screen bg-brand-bg flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-brand-blue/10 bg-brand-bg/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-center">
          <Link href="/" className="text-2xl font-medium tracking-wide text-brand-text">
            Creador <span style={{ color: "#FF6A00" }}>O.S</span>
          </Link>
        </div>
      </header>

      <div
        className={`flex-1 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* ── HEADLINE ── */}
        <div className="text-center px-4 pt-14 pb-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: "#FF6A00" }}>
            IMPORTANTE: Tu Llamada NO Está Confirmada...
          </h1>
        </div>

        {/* ── PASO 1: VIDEO LOOM ── */}
        <section className="max-w-4xl mx-auto px-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text text-center mb-6">
            Paso 1: Mira este breve vídeo para confirmar tu llamada
          </h2>
          <div className="relative rounded-2xl overflow-hidden" style={{ paddingTop: "56.25%" }}>
            <iframe
              src={`https://www.loom.com/embed/${LOOM_ID}?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true`}
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              title="Video de confirmación"
            />
          </div>
        </section>

        {/* ── PASO 2: CONFIRMA LA LLAMADA ── */}
        <section className="max-w-4xl mx-auto px-4 mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-3">Paso 2: Confirma la Llamada</h2>
          <p className="text-brand-muted mb-2">
            Busca en el email por{" "}
            <strong className="text-brand-text">"Calendario Personal"</strong>
          </p>
          <p className="text-brand-muted mb-8">
            Haz clic en{" "}
            <strong className="text-brand-text">"Añadir al calendario"</strong>{" "}
            y luego a{" "}
            <strong className="text-brand-text">"SI"</strong> a la invitación del calendario
          </p>
          <div className="rounded-2xl overflow-hidden border border-brand-blue/20 max-w-3xl mx-auto">
            <img
              src="/ty-calendly.png"
              alt="Instrucciones confirmación email Calendly"
              className="w-full h-auto"
            />
          </div>
        </section>

        {/* ── PASO 3: VIDEO YOUTUBE ── */}
        <section className="max-w-4xl mx-auto px-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text text-center mb-2">
            Paso 3: Revisa Este Vídeo
          </h2>
          <p className="text-brand-muted text-center mb-6 max-w-2xl mx-auto">
            Descubre el sistema que ha ayudado a mis clientes a generar decenas de miles de € en sus primeros 30 días
          </p>
          <div className="relative rounded-2xl overflow-hidden" style={{ paddingTop: "56.25%" }}>
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?rel=0&modestbranding=1`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              title="Sistema Creador OS"
            />
          </div>
        </section>

        {/* ── PASO 4: RESULTADOS ── */}
        <section className="max-w-4xl mx-auto px-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text text-center mb-8">
            Paso 4: Mira Algunos De Nuestros Resultados
          </h2>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {RESULT_IMAGES.map((img) => (
              <div key={img.src} className="break-inside-avoid rounded-xl overflow-hidden border border-brand-blue/10">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto block"
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-brand-blue/10 pt-8 pb-10">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-xs text-brand-disabled leading-relaxed text-center max-w-4xl mx-auto mb-4">
            <strong className="text-brand-disabled">Descargo de Responsabilidad:</strong> Los resultados
            mostrados son casos reales de clientes, pero no son típicos ni están garantizados. Los resultados
            varían según el esfuerzo, situación de partida e implementación del sistema. Este sitio no forma
            parte de Facebook™, Instagram™ o Meta Platforms Inc. y no está respaldado por Meta de ninguna manera.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-brand-disabled text-xs">
            <Link href="/legal" className="hover:text-brand-muted transition">Aviso Legal</Link>
            <Link href="/accesibilidad" className="hover:text-brand-muted transition">Accesibilidad</Link>
            <Link href="/cookies" className="hover:text-brand-muted transition">Cookies</Link>
            <Link href="/privacidad" className="hover:text-brand-muted transition">Privacidad</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
