import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "ULAS - Unit Layanan Aduan Surakarta",
  description:
    "Sampaikan suara Anda, kami rawat kotanya. Laporkan jalan rusak, layanan yang lambat, atau aspirasi untuk lingkungan Anda.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}