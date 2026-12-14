import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dwi Reza Ariyadi — Data, Software & IoT",
  description: "Personal portfolio of Dwi Reza Ariyadi, an Informatics graduate working across data analytics, machine learning, software development, and IoT.",
  metadataBase: new URL("https://dwirezaa.my.id"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dwi Reza Ariyadi — Data, Software & IoT",
    description: "Data analytics, machine learning, software development, and IoT portfolio.",
    url: "https://dwirezaa.my.id",
    siteName: "Dwi Reza Ariyadi",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
