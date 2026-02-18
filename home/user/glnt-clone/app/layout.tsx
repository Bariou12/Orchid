import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G∴L∴N∴T∴ - Grande Loge Nationale Togolaise",
  description:
    "La Grande Loge Nationale Togolaise œuvre pour l'harmonie, la fraternité et l'unité. Sous l'équerre et le compas s'éveille la Sagesse.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
