import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Montserrat, Sora, Merriweather } from "next/font/google";
import "./globals.css";


const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["300", "700"], 
  variable: "--font-montserrat" 
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jiho Mixing & Mastering",
  description: "Global mixing services for independent artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${merriweather.variable} ${sora.variable} ${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-[#1A1A1B] text-[#E1E1E1] flex flex-col font-serif" style={{ fontFamily: "var(--font-merriweather), var(--font-sora), var(--font-montserrat), var(--font-inter), serif" }}>
        {children}
      </body>
    </html>
  );
}
