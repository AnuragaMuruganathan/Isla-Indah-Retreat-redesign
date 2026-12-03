import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cormorant = localFont({
  src: "../public/fonts/cormorant-garamond-latin.woff2",
  display: "swap",
  variable: "--font-cormorant",
  weight: "400 700",
  style: "normal",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://islaindahretreat.com"),
  title: "Isla Indah Retreat | Yoga & Surf in Nusa Lembongan",
  description:
    "Yoga and surf retreats, island experiences, boutique rooms and private villas in Jungutbatu Village, Nusa Lembongan.",
  keywords: [
    "Isla Indah Retreat",
    "Nusa Lembongan retreat",
    "Bali yoga retreat",
    "surf retreat",
    "Jungutbatu accommodation",
  ],
  openGraph: {
    title: "Isla Indah Retreat | Nusa Lembongan",
    description: "Yoga, surf and island stays in Jungutbatu Village.",
    type: "website",
    images: [{ url: "/images/lembongan.webp", width: 1600, height: 744 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073c34",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>{children}</body>
    </html>
  );
}
