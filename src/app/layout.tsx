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
  title: "Ultratech sistemas",
  description: "Ultratech Sistemas é especializada em projetos de energia solar fotovoltaica e engenharia elétrica. Oferecemos soluções completas em consultoria, instalação e manutenção, garantindo eficiência energética, economia na conta de luz e sustentabilidade para residências, empresas e indústrias.",

verification: {
  google: "nVNJ-ZkNN39Lbz1Nu3nr8boppxClK8gYEcyBsHjAexM",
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
