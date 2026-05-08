# Creador OS — VSL Landing Page

Next.js 14 + Tailwind CSS | Deploy en Vercel

## Setup rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Dev server
npm run dev
# → http://localhost:3000

# 3. Build para producción
npm run build
```

## Configuración del cliente

Todo en `app/page.tsx`, bloque `CONFIG` (línea ~15):

```ts
const CONFIG = {
  videoId: "dQw4w9WgXcQ",        // YouTube Video ID de tu VSL
  videoProvider: "youtube",       // "youtube" | "vimeo" | "wistia"
  ctaDelay: 30,                   // Segundos hasta que aparece el CTA
  calendarUrl: "https://...",     // URL de tu Calendly / agenda
  whatsappNumber: "+34600000000", // WhatsApp de contacto
};
```

## Deploy en Vercel

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Producción
vercel --prod
```

O conecta el repo en vercel.com → Import Project.

## Conectar formulario a CRM

En `app/page.tsx` función `handleSubmit`, reemplaza el `await new Promise(...)` con tu webhook:

```ts
// Ejemplo con Make / Zapier
await fetch("https://hook.make.com/tu-webhook", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});

// Ejemplo con ActiveCampaign
await fetch("/api/subscribe", { method: "POST", body: JSON.stringify(form) });
```

## Estructura

```
creador-vsl/
├── app/
│   ├── page.tsx          ← VSL Landing (edita aquí el copy)
│   ├── thank-you/
│   │   └── page.tsx      ← Thank You page
│   ├── layout.tsx
│   └── globals.css
├── tailwind.config.ts    ← Colores brand
└── package.json
```

## Colores del sistema (Creador OS)

| Token | Hex | Uso |
|-------|-----|-----|
| `brand-bg` | `#0A0F2A` | Fondo principal |
| `brand-orange` | `#FF6A00` | CTA, highlights |
| `brand-blue` | `#2F6BFF` | Links, datos, UI |
| `brand-violet` | `#7B61FF` | Branding, tags |
| `brand-text` | `#F5F5F5` | Texto principal |
| `brand-muted` | `#A0A3BD` | Texto secundario |
