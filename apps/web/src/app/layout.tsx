import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mati-Tech Text Humanizer",
  description: "A multilingual text transformation platform by Mati-Tech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
