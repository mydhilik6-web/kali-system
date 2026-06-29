import type { Metadata } from "next";
import "./globals.css";
import ScanLine from "@/components/ScanLine";

export const metadata: Metadata = {
  title: "KALI",
  description: "Gamified real-life RPG system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScanLine />
        {children}
      </body>
    </html>
  );
}
