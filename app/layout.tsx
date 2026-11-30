import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kigumi Custom Studio",
  description: "Desain totebag custom Kigumi Creative Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
