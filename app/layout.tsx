import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/allura/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aristeo · Tartas de queso artesanales en Las Palmas",
  description:
    "Descubre nuestras tartas de queso y encarga tu favorita en el obrador de la calle Arena 4, en Triana, Las Palmas de Gran Canaria.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
