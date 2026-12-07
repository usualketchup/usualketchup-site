import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import site from "@/content/site.json";
import BootScreen from "@/components/BootScreen";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: `${site.name} · ${site.handle}`,
  description: "I build products at the intersection of AI, money, and psychology, and I ship them solo.",
};

// Runs before paint: hide the boot screen if it already played this session.
const bootOnce = `try{if(sessionStorage.getItem('booted'))document.documentElement.classList.add('booted');sessionStorage.setItem('booted','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootOnce }} />
      </head>
      <body>
        <BootScreen />
        {children}
      </body>
    </html>
  );
}
