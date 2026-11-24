import type { Metadata } from "next";
import "7.css/dist/7.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edson Araújo | Portfólio",
  description:
    "Portfólio de Edson Araújo, Desenvolvedor Full Stack com experiência em Java, Spring, React, Next.js, TypeScript e AWS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
