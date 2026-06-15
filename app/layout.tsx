import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: allow side-effect CSS import without type declarations
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "João Lucas · Desenvolvedor de Software",
  description:
    "Portfólio de João Lucas — desenvolvedor backend especializado em TypeScript, NestJS e arquiteturas escaláveis.",
  openGraph: {
    title: "João Lucas · Desenvolvedor de Software",
    description:
      "Construo sistemas backend robustos e escaláveis com foco em código limpo e arquitetura sólida.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}