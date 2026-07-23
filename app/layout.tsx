import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pedagogia da Afeição",
  description:
    "Plataforma para preenchimento de fichas e demonstração científica da tese Pedagogia da Afeição.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-gray-50 antialiased">{children}</body>
    </html>
  );
}
