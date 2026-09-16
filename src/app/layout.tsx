import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { MetaPixel } from "@/components/site/MetaPixel";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Vidrios y Aluminios "El Proletario" Huaraz | Mamparas, Ventanas, Puertas, Acrílicos',
  description: 'Vidriería en Huaraz especializada en venta de aluminios, instalación de ventanas (Serie 20, 25, 80), vidrios catedral/reflejante/incoloro, mamparas, acrílicos, cuadros y accesorios. Cotización gratis en 24h.',
  keywords: [
    "vidriería Huaraz",
    "vidrios Huaraz",
    "aluminios Huaraz",
    "aluminios al por mayor Huaraz",
    "mamparas Huaraz",
    "ventanas de aluminio Huaraz",
    "serie 20 aluminio",
    "serie 25 aluminio",
    "serie 80 aluminio",
    "vidrio catedral Huaraz",
    "vidrio reflejante Huaraz",
    "acrilicos Huaraz",
    "policarbonato Huaraz",
    "pizarras acrilicas",
    "cuadros de aluminio",
    "vidriería Áncash",
    "El Proletario vidriería",
    "Limatambo Huaraz",
  ],
  authors: [{ name: 'Vidrios y Aluminios "El Proletario"' }],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
    apple: "/icon-192.png",
  },
  openGraph: {
    title: 'Vidrios y Aluminios "El Proletario" Huaraz',
    description: 'Aluminios, vidrios, mamparas, acrílicos y accesorios en Huaraz. Serie 20, 25, 80. Cotiza gratis en 24h.',
    url: "https://el-proletario.vercel.app",
    siteName: "El Proletario",
    type: "website",
    locale: "es_PE",
  },
  twitter: {
    card: "summary_large_image",
    title: 'Vidrios y Aluminios "El Proletario" Huaraz',
    description: 'Aluminios, vidrios, mamparas, acrílicos y accesorios en Huaraz. Cotiza gratis en 24h.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Schema.org LocalBusiness structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <GoogleAnalytics />
          <MetaPixel />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
