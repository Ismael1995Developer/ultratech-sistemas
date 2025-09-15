import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
  description:
    "Projetos de energia solar, sistemas elétricos e consultoria em engenharia. Economia, sustentabilidade e eficiência para residências e empresas.",
  keywords: [
    "energia solar",
    "painéis solares",
    "engenharia elétrica",
    "projetos elétricos",
    "consultoria em engenharia",
    "eficiência energética",
    "sustentabilidade",
    "Ultratech Sistemas",
  ],
  openGraph: {
    title: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
    description:
      "Soluções inteligentes em energia solar e elétrica para residências e empresas.",
    url: "https://www.ultratechsistemas.com.br",
    siteName: "Ultratech Sistemas",
    images: [
      {
        url: "/images/og-image.png", // imagem de preview (1200x630 recomendado)
        width: 1200,
        height: 630,
        alt: "Ultratech Sistemas Energia Solar",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  verification: {
    google: "nVNJ-ZkNN39Lbz1Nu3nr8boppxClK8gYEcyBsHjAexM", // código do Google Search Console
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
