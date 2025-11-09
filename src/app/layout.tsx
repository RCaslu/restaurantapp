import "./globals.css";

import type { Metadata } from "next";
import { Poppins } from "next/font/google";

const getPoppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Restaurant App",
  description: "A restaurant application built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${getPoppins.className} antialiased`}>{children}</body>
    </html>
  );
}
