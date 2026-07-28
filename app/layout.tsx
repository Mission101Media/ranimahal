import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ranimahalny.com"),
  title: "Rani Mahal | Fine Indian Cuisine in Mamaroneck, NY",
  description:
    "Authentic Indian cuisine, tandoori specialties, vegetarian favorites, catering, pickup, and warm hospitality in Mamaroneck, New York.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Rani Mahal | Fine Indian Cuisine",
    description:
      "Time-honored Indian recipes and warm hospitality in the heart of Mamaroneck.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rani Mahal | Fine Indian Cuisine",
    description:
      "Time-honored Indian recipes and warm hospitality in the heart of Mamaroneck.",
    images: ["/og.png"],
  },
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
