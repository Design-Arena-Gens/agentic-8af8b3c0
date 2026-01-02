import type { Metadata } from "next";
import "./globals.css";
import { Noto_Serif_Devanagari } from "next/font/google";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  weight: ["400", "600"],
  subsets: ["devanagari"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Devanagari Greeting",
  description: "A greeting rendered in the Devanagari script."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mr">
      <body className={notoSerifDevanagari.className}>{children}</body>
    </html>
  );
}
