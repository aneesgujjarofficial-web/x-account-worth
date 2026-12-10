import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "X Account Worth",
  description: "Calculate the worth of any X account",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
