import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creador OS — Sistema Híbrido de Adquisición High Ticket",
  description:
    "Implementamos en tu negocio el Sistema Híbrido de Adquisición para cerrar 6–8 clientes high ticket cada mes de forma predecible.",
  openGraph: {
    title: "Creador OS — Sistema Híbrido de Adquisición High Ticket",
    description:
      "Cierra 6–8 clientes high ticket cada mes de forma predecible sin depender de la viralidad.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=neue-montreal@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
