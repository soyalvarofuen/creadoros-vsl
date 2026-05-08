import Link from "next/link";
import { ReactNode } from "react";

const FOOTER_LINKS = [
  { href: "/legal", label: "Aviso Legal" },
  { href: "/accesibilidad", label: "Accesibilidad" },
  { href: "/cookies", label: "Política de Cookies" },
  { href: "/privacidad", label: "Política de Privacidad" },
];

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-brand-bg flex flex-col">
      <header className="w-full border-b border-brand-blue/10 bg-brand-bg/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-2xl font-medium tracking-wide text-brand-text">
            Creador <span style={{ color: "#FF6A00" }}>O.S</span>
          </Link>
          <Link href="/" className="text-brand-muted text-sm hover:text-brand-text transition">
            ← Volver
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-16 flex-1">
        <h1 className="text-3xl font-bold text-brand-text mb-2">{title}</h1>
        <p className="text-brand-muted text-sm mb-10">Última actualización: mayo 2026</p>
        <div className="flex flex-col gap-8 text-brand-muted leading-relaxed">
          {children}
        </div>
      </div>

      <footer className="border-t border-brand-blue/10 py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4 text-brand-disabled text-sm">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-brand-muted transition">
                {l.label}
              </Link>
            ))}
          </div>
          <p className="text-center text-brand-disabled text-xs">
            Creador OS © {new Date().getFullYear()} — Alvaro Nicolás Fuentes Rodríguez — NIF: 73264762X
          </p>
        </div>
      </footer>
    </main>
  );
}
