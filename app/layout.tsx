import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { HeaderWrapper } from "@/components/layout/HeaderWrapper";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://housia.com'),
  title: "HOUSIA - Fulfillment Boutique Tecnificado | Mercado Libre y Tiendanube",
  description: "Soluciones de logística automática para vendedores de Mercado Libre y Tiendanube. Housing, picking y packing especializado con integración 100% automática.",
  keywords: ["Logística Mercado Libre", "Almacenamiento Tiendanube", "Picking y Packing", "Housing Logístico", "Logística E-commerce México", "Automación Inventario"],
  authors: [{ name: "HOUSIA - Fulfillment Tecnificado" }],
  creator: "HOUSIA",
  publisher: "HOUSIA",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "HOUSIA - Fulfillment Boutique Tecnificado",
    description: "Crece sin límites. Soluciones logísticas automáticas para tu e-commerce.",
    url: 'https://housia.com',
    siteName: 'HOUSIA',
    locale: 'es_MX',
    type: 'website',
    images: [
      {
        url: '/images/hero-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Soluciones Logísticas Automáticas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "HOUSIA - Fulfillment Boutique Tecnificado",
    description: "Soluciones logísticas automáticas para Mercado Libre y Tiendanube.",
    images: ['/images/hero-image.jpg'],
  },
  alternates: {
    canonical: 'https://housia.com',
  },
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
      </head>
      <body className="antialiased">
        <HeaderWrapper />
        {children}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || ""} />
      </body>
    </html>
  );
}
