import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/roboto-slab";
import "@fontsource/allura/latin-400.css";
import "./globals.css";

const display = localFont({
  src: "./aristeo-display.woff2",
  variable: "--font-display",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Aristeo · Tartas de queso artesanales en Las Palmas",
  description:
    "Descubre nuestras tartas de queso y encarga tu favorita en el obrador de la calle Arena 4, en Triana, Las Palmas de Gran Canaria.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={display.variable}>
      <body>{children}</body>
    </html>
  );
}
