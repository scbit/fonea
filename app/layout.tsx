import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FONEA — hablá como lo escuchás",
  description: "Escuchá, completá y aprendé inglés con IPA y pronunciación en español fonético.",
  icons: {
    icon: "/fonea-logo.png",
    shortcut: "/fonea-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
