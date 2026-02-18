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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oxygen:wght@300;400;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Poppins:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
