import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asociación Nacional contra el Fraude | Institución Gubernamental de Protección y Recuperación",
  description: "Organismo gubernamental de apoyo integral a víctimas de fraudes cibernéticos e inversiones fraudulentas. Rastreos de transacciones y gestiones ante autoridades y bancos.",
  keywords: ["recuperacion de fondos", "asociacion nacional contra el fraude", "fraude digital", "recuperar dinero", "fraude en linea"],
  authors: [{ name: "Asociación Nacional contra el Fraude" }],
  openGraph: {
    title: "Asociación Nacional contra el Fraude | Organismo Gubernamental",
    description: "Defensa jurídica y tecnológica gubernamental contra fraudes digitales.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${oswald.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-emerald-500 selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
