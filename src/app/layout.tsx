import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const gilland = localFont({
  src: [
    {
      path:"../../public/fonts/Gilland.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-gilland",
  display: "swap",
});

const helvetica = localFont({
  src: "../../public/fonts/Helvetica.woff2",
  variable: "--font-helvetica",
  display: "swap",
});

const youngBest = localFont({
  src: "../../public/fonts/Young Best.woff2",
  variable: "--font-youngBest",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hantam Suara Official",
  description: "Media Partner Musik Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <body className={`${gilland.variable} ${helvetica.variable} ${youngBest.variable} bg-dark text-[#de3163]`}>
      <Navbar />
      {children}
      <Footer />
    </body>
    </html>
  )
}
