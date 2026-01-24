import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Club Halcones MVP",
  description: "MVP de gestión para el Club Deportivo y Cultural Halcones",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </body>
    </html>
  );
}
