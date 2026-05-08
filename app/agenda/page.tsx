"use client";

import Link from "next/link";
import { useEffect } from "react";

const CALENDLY_URL = "https://calendly.com/alvaro-fuentes-creadoros/calendario-personal";

export default function AgendaPage() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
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

      {/* Hero */}
      <div className="text-center px-4 pt-14 pb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text mb-4">
          Tu solicitud ha sido{" "}
          <span style={{ color: "#FF6A00" }}>Aprobada!</span>
        </h1>
        <p className="text-2xl md:text-3xl font-semibold mt-4" style={{ color: "#FF6A00" }}>
          Agenda Tu Llamada Estratégica Abajo
        </p>
        <div className="w-24 h-px bg-brand-blue/30 mx-auto mt-6" />
      </div>

      {/* Calendly embed */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 pb-12">
        <div
          className="calendly-inline-widget w-full rounded-2xl overflow-hidden"
          data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=0A0F2A&text_color=F5F5F5&primary_color=FF6A00`}
          style={{ minWidth: "320px", height: "700px" }}
        />
      </div>

      {/* Footer */}
      <footer className="border-t border-brand-blue/10 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-brand-disabled text-xs">
          Creador OS © {new Date().getFullYear()} ·{" "}
          <Link href="/legal" className="hover:text-brand-muted transition">Aviso Legal</Link>
          {" · "}
          <Link href="/accesibilidad" className="hover:text-brand-muted transition">Accesibilidad</Link>
          {" · "}
          <Link href="/cookies" className="hover:text-brand-muted transition">Cookies</Link>
          {" · "}
          <Link href="/privacidad" className="hover:text-brand-muted transition">Privacidad</Link>
        </div>
      </footer>
    </main>
  );
}
