import type { Metadata } from "next";
import Navbar from "@/Components/Shared/Navbar";
import Footer from "@/Components/Shared/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "ByteWave Interior | Crafting Signature Spaces for Modern Living",
  description:
    "Full-service residential and commercial interior architecture, space planning, and bespoke handcrafted furnishings.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-full flex flex-col antialiased bg-[#f8f8f8] text-[#111111]">
        {/* Reusable SVG Gradients used across furniture illustrations */}
        <svg
          width="0"
          height="0"
          className="absolute pointer-events-none opacity-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gWood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d29a62" />
              <stop offset="1" stopColor="#8a5428" />
            </linearGradient>
            <linearGradient id="gDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6b5444" />
              <stop offset="1" stopColor="#2f221a" />
            </linearGradient>
            <linearGradient id="gFab" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6edd8" />
              <stop offset="1" stopColor="#d9c8a0" />
            </linearGradient>
            <linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dfe3e6" />
              <stop offset="1" stopColor="#8f979d" />
            </linearGradient>
            <linearGradient id="gPink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f08a82" />
              <stop offset="1" stopColor="#d05a6a" />
            </linearGradient>
            <linearGradient id="gPink2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f9aaa3" />
              <stop offset="1" stopColor="#e4707b" />
            </linearGradient>
          </defs>
        </svg>

        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
