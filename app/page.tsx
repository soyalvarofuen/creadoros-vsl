"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ─── CONFIG — Cambia estos valores según tu cliente ───────────────────────────
const CONFIG = {
  videoId: "3_eiqOx91EE",           // YouTube Video ID (reemplaza con el de tu VSL)
  videoProvider: "youtube" as const, // "youtube" | "vimeo" | "wistia"
  ctaDelay: 30,                     // Segundos hasta que aparece el botón CTA
  calendarUrl: "https://calendly.com/alvarocreador",  // URL de tu Calendly
  whatsappNumber: "+34600000000",    // Tu número de WhatsApp
};
// ─────────────────────────────────────────────────────────────────────────────


function VideoEmbed({ videoId, provider }: { videoId: string; provider: string }) {
  const getSrc = () => {
    if (provider === "youtube")
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`;
    if (provider === "vimeo")
      return `https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1&background=1`;
    if (provider === "wistia")
      return `https://fast.wistia.net/embed/iframe/${videoId}?autoPlay=true&muted=true`;
    return "";
  };

  return (
    <iframe
      src={getSrc()}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      className="absolute inset-0 w-full h-full"
      title="VSL Creador OS"
    />
  );
}

function TypeformModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);

    // Escucha el evento de envío del formulario de Typeform
    const onMsg = (e: MessageEvent) => {
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.type === "form-submit" || data?.name === "form-submit") {
          window.location.href = `${window.location.origin}/agenda`;
        }
      } catch {}
    };
    window.addEventListener("message", onMsg);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("message", onMsg);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ maxWidth: 640, height: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full text-white font-bold"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          ✕
        </button>
        <iframe
          src="https://form.typeform.com/to/v9aJvleT"
          className="w-full h-full border-0"
          allow="camera; microphone; autoplay; encrypted-media"
          title="Formulario de aplicación"
        />
      </div>
    </div>
  );
}

function CountdownCTA({
  delay,
  label = "APLICAR AL PROGRAMA",
}: {
  delay: number;
  calendarUrl?: string;
  label?: string;
}) {
  const [secondsLeft, setSecondsLeft] = useState(delay);
  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) { setVisible(true); return; }
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { clearInterval(t); setVisible(true); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  if (visible) {
    return (
      <>
        {showModal && <TypeformModal onClose={() => setShowModal(false)} />}
        <div className="animate-fade-up text-center">
          <button onClick={() => setShowModal(true)} className="btn-cta text-lg">
            ⚡ {label}
          </button>
          <p className="text-brand-muted text-sm mt-3">
            Solo para dueños de negocio que ya crean contenido · Plazas limitadas
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-3 glass-card px-6 py-3">
        <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
        <span className="text-brand-muted text-sm">
          El botón aparecerá en{" "}
          <span className="text-brand-text font-bold">{secondsLeft}s</span>
        </span>
      </div>
    </div>
  );
}


const FAQ_ITEMS = [
  {
    q: "¿Para quién es este sistema?",
    a: "Este sistema está diseñado para coaches, consultores, agencias, negocios de servicios e infoproductores que venden servicios o programas high ticket (+1.000€) y quieren generar un flujo constante de llamadas cualificadas a través de Instagram.",
  },
  {
    q: "¿Necesito tener muchos seguidores o ser influencer?",
    a: "No. El sistema no depende de la viralidad ni del número de seguidores. Trabajamos con posicionamiento, mensaje y anuncios estratégicos para atraer a las personas correctas, incluso con audiencias pequeñas.",
  },
  {
    q: "¿Cuánto tiempo tarda en verse resultados?",
    a: "Dependiendo del punto de partida de cada negocio, nuestros clientes suelen empezar a ver tracción y llamadas cualificadas en los primeros 30 a 120 días de implementación del sistema.",
  },
  {
    q: "¿Es un curso o me acompañan en la implementación?",
    a: "No es un curso. Es un sistema con acompañamiento estratégico. Trabajamos contigo de forma directa para implementar cada fase del sistema en tu negocio, revisar resultados y ajustar lo que sea necesario para alcanzar tus objetivos.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-brand-text mb-3">
          Preguntas <span className="gradient-text">frecuentes</span>
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {FAQ_ITEMS.map((item, i) => (
          <div
            key={i}
            className="glass-card overflow-hidden transition-all"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
            >
              <span className="font-semibold text-brand-text text-sm">{item.q}</span>
              <span
                className="text-brand-muted flex-shrink-0 transition-transform duration-200"
                style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                ▼
              </span>
            </button>
            {open === i && (
              <div className="px-6 pb-5">
                <p className="text-brand-muted text-sm leading-relaxed">{item.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function VSLPage() {
  return (
    <main className="min-h-screen bg-brand-bg">
      {/* ── HEADER ── */}
      <header className="w-full border-b border-brand-blue/10 bg-brand-bg/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-center">
          <Link href="/" className="text-2xl font-medium tracking-wide text-brand-text">
            Creador <span style={{ color: "#FF6A00" }}>O.S</span>
          </Link>
        </div>
      </header>

      {/* ── HERO HEADLINE ── */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8 text-center">
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 text-sm text-brand-muted">
          <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
          Solo para dueños de negocio que ya crean contenido
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-brand-text">
          Implementa el{" "}
          <span className="gradient-text">Sistema Híbrido</span>
          <br />
          de Adquisición y cierra{" "}
          <span className="gradient-text-orange-violet">6–8 clientes</span>
          <br />
          high ticket cada mes
        </h1>
        <p className="text-brand-muted text-lg max-w-3xl mx-auto leading-relaxed">
          Sin crear contenido viral, ni pasar horas grabando que no convierte.
          Solo un sistema que convierte{" "}
          <strong className="text-brand-text">atención en confianza</strong> y
          confianza en clientes.
        </p>
      </section>

      {/* ── VIDEO SECTION ── */}
      <section className="max-w-5xl mx-auto px-6 pb-4">
        <div className="relative rounded-2xl overflow-hidden" style={{ paddingTop: "56.25%", position: "relative" }}>
          <VideoEmbed videoId={CONFIG.videoId} provider={CONFIG.videoProvider} />
        </div>

        {/* CTA bajo el video — mismo timer compartido */}
        <div className="mt-8">
          <CountdownCTA delay={CONFIG.ctaDelay} calendarUrl={CONFIG.calendarUrl} />
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text text-center mb-12">
          Mira los resultados de nuestros clientes
        </h2>

        <div className="flex flex-col gap-6">
          {[
            {
              name: "PABLO RODRIGUEZ",
              role: "Experto en Linkedin B2B",
              antes: "1.500€/mes",
              despues: "+9.500€/mes",
              tiempo: "24 días",
              contexto: "Reposicionamos su Oferta y pasamos de ser una Formación a un Programa de Acompañamiento 1-1 para profesionales y dueños de negocio B2B.",
              img: "/pablo.png",
            },
            {
              name: "PEDRO BUERBAUM",
              role: "Club Privado de Inversión en Startups",
              antes: "7.000 seguidores no cualificados, sin interacción",
              despues: "+13.000 seguidores cualificados, 500 plazas cubiertas",
              tiempo: "90 días",
              contexto: "Proyecto nuevo, sin un Sistema de Contenido que trajera leads cualificados y ventas. Tras 30 días le ayudamos a cubrir 500 plazas para su Comunidad Privada.",
              img: "/pedro.png",
            },
            {
              name: "REBECA JIMÉNEZ",
              role: "Infoproductora de Oposiciones",
              antes: "0€/mes",
              despues: "+5.000€/mes",
              tiempo: "35 días",
              contexto: "Proyecto nuevo, sin producto ni Instagram. Redefinimos su oferta y tras 30 días alcanzamos los 5.000€/mes con un ROAS de 8.83.",
              img: "/rebeca.png",
            },
          ].map((t) => (
            <div key={t.name} className="glass-card p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 flex flex-col gap-3">
                <h3 className="text-2xl font-bold text-brand-text">{t.name}</h3>
                <p className="text-brand-orange font-semibold text-sm">{t.role}</p>
                <div className="flex flex-col gap-2 mt-2 text-sm">
                  <p className="text-brand-text"><span className="text-brand-muted font-medium">Antes: </span>{t.antes}</p>
                  <p className="text-brand-text"><span className="text-brand-muted font-medium">Después: </span>{t.despues}</p>
                  <p className="text-brand-text"><span className="text-brand-muted font-medium">Tiempo: </span>{t.tiempo}</p>
                  <p className="text-brand-muted mt-1"><span className="text-brand-text font-medium">Contexto: </span>{t.contexto}</p>
                </div>
              </div>
              <div className="flex-shrink-0 w-56 h-56 rounded-2xl overflow-hidden">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover object-top" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA con timer debajo de testimonios */}
        <div className="mt-12 text-center">
          <CountdownCTA delay={CONFIG.ctaDelay} calendarUrl={CONFIG.calendarUrl} label="APLICAR AL PROGRAMA" />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-3">
              Las 3 fases del{" "}
              <span className="gradient-text">sistema</span>
            </h2>
            <p className="text-brand-muted">
              Una arquitectura diseñada para convertir atención en clientes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                phase: "01",
                title: "Oferta y Posicionamiento Estratégico",
                icon: "🎯",
                items: [
                  "Refinamos tu Oferta para que suene clara, específica y premium",
                  "Definimos tu Cliente Ideal alineado con tu Oferta",
                  "Ajustamos tu Identidad de Marca, Mensaje y Posicionamiento",
                ],
                color: "#FF6A00",
              },
              {
                phase: "02",
                title: "Arquitectura de Contenido",
                icon: "⚙️",
                items: [
                  "Estrategia de Contenido para captar Leads Cualificados",
                  "Anuncios alineados con los dolores de tu ICP",
                  "Nutrición que prepara al lead antes de la llamada",
                ],
                color: "#7B61FF",
              },
              {
                phase: "03",
                title: "Escalado Predecible",
                icon: "📈",
                items: [
                  "Sistema de Ventas High Ticket implementado",
                  "Revisión de KPIs para identificar cuellos de botella",
                  "Plan de Escalado para mantener 10.000€/mes recurrentes",
                ],
                color: "#2F6BFF",
              },
            ].map((phase) => (
              <div
                key={phase.phase}
                className="glass-card p-6 flex flex-col gap-4 hover:border-brand-blue/40 transition-all"
                style={{ borderTop: `2px solid ${phase.color}` }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{phase.icon}</span>
                  <span className="text-xs font-bold" style={{ color: phase.color }}>
                    FASE {phase.phase}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-brand-text">
                  {phase.title}
                </h3>
                <ul className="flex flex-col gap-2 mt-auto">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-brand-muted text-xs leading-relaxed"
                    >
                      <span style={{ color: phase.color }} className="mt-0.5 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FAQ />


      {/* ── FOOTER ── */}
      <footer className="border-t border-brand-blue/10 pt-8 pb-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-brand-disabled text-sm mb-8">
            <span className="text-sm font-medium text-brand-disabled">
              Creador <span style={{ color: "#FF6A00" }}>O.S</span> © {new Date().getFullYear()}
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <Link href="/legal" className="hover:text-brand-muted transition">Aviso Legal</Link>
              <Link href="/accesibilidad" className="hover:text-brand-muted transition">Accesibilidad</Link>
              <Link href="/cookies" className="hover:text-brand-muted transition">Cookies</Link>
              <Link href="/privacidad" className="hover:text-brand-muted transition">Privacidad</Link>
            </div>
          </div>
          {/* Disclaimer */}
          <div className="border-t border-brand-blue/10 pt-6">
            <p className="text-xs text-brand-disabled leading-relaxed text-center max-w-4xl mx-auto">
              <strong className="text-brand-disabled">Descargo de Responsabilidad:</strong> Los resultados mencionados en esta página son casos reales de clientes de Creador OS, pero no son típicos ni están garantizados. Los resultados individuales variarán en función del esfuerzo, experiencia, situación de partida y otros factores. Este sitio no forma parte de Facebook™, Instagram™ o Meta Platforms Inc. Además, este sitio NO está respaldado por Meta de ninguna manera. FACEBOOK™ e INSTAGRAM™ son marcas registradas de META PLATFORMS, INC. La información proporcionada en esta página es solo con fines educativos e informativos. No constituye asesoramiento financiero, legal ni profesional de ningún tipo.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
