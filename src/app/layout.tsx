import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body-sans",
});

export const metadata: Metadata = {
  title: "Xiaoxi Chang (Jessica) | Real Estate",
  description: "Professional real estate guidance from Xiaoxi Chang (Jessica) of the Terry Jia Team.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-warm-ivory text-deep-forest antialiased">
        {children}
      </body>
    </html>
  );
}