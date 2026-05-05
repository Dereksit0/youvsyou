import type { Metadata } from "next";
import { Oswald, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "You vs You | Boxing Lifestyle Studio — Cholula, Puebla",
  description:
    "Estudio de Box + Fitness de élite en Plaza Cumbres, Cholula. Entrena con el Pro Iván Montero. Reserva tu clase de prueba hoy.",
  keywords: ["boxing", "box", "fitness", "cholula", "puebla", "estudio", "iván montero"],
  openGraph: {
    title: "You vs You | Boxing Lifestyle Studio",
    description: "Box + Fitness de élite en Cholula, Puebla.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/favicon.png",
        href: "/favicon.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${oswald.variable} ${barlowCondensed.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="min-h-screen bg-[#1F1F1D] text-[#FEFEFD] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
