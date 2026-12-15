import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { fontVars } from "@/lib/fonts";
import { META, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.title,
  description: META.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: META.title,
    description: META.description,
    url: "/",
    siteName: "Átrio by Nexa",
    locale: "pt_BR",
    type: "website",
    images: [{ url: META.ogImage, width: 1200, height: 630, type: "image/jpeg", alt: META.ogImageAlt }],
  },
  twitter: { card: "summary_large_image", title: META.title, description: META.description, images: [META.ogImage] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = { themeColor: "#F3F0E8", width: "device-width", initialScale: 1 };

// html.js marca que há JavaScript antes da primeira pintura: só então o CSS esconde o que vai entrar animado.
// O vigia tira a marca se o código de movimento não subir em 4 s, para nenhum conteúdo ficar invisível.
const BOOT =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__atrioMotion)document.documentElement.classList.remove('js')},4000)";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
