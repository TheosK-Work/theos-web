import type { Metadata, Viewport } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { GlobalOverlays } from "@/components/GlobalOverlays";
import { PwaRegister } from "@/components/PwaRegister";

const oswald = Oswald({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });

export const viewport: Viewport = {
  themeColor: "#2563EB",
};

export const metadata: Metadata = {
  title: "TheOS Project — Stop Building in Isolation",
  description: "100% free inter-college student network for serious builders.",
  manifest: "./manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "TheOS Project" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${oswald.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning className="font-sans bg-[#F1F5FB] text-[#0A0A0A] antialiased selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="ambient-grid absolute inset-0" />
          <div className="absolute -top-32 left-[10%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/18 blur-[120px]" />
          <div className="absolute top-[40%] right-[8%] h-[26rem] w-[26rem] rounded-full bg-[#3B66B0]/20 blur-[120px]" />
        </div>
        <PwaRegister />
        <GlobalOverlays />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
