import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "../styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatho.com.br"),
  title: {
    template: "%s | Fatho Oral Clinic",
    default: "Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo"
  },
  description:
    "Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP. Limpeza, implantes, clareamento, botox e muito mais. 4,9 ★ no Google.",
  keywords: [
    "dentista em Moema",
    "clínica odontológica Moema",
    "implante dentário Moema SP",
    "clareamento dental São Paulo",
    "odontopediatra Moema",
    "facetas dentárias São Paulo",
    "botox odontológico SP",
    "dentista São Paulo"
  ],
  authors: [{ name: "Fatho Oral Clinic" }],
  creator: "Fatho Oral Clinic",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Fatho Oral Clinic",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.webp"]
  },
  robots: {
    index: true,
    follow: true
  }
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-body bg-champagne text-charcoal antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
