"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStatusMsg(`Thank you! Our design team will contact you at ${email.trim()}.`);
      setEmail("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#052124] text-white pt-14 sm:pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Background ambient architectural glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#0b6b73]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[300px] bg-[#f08a1c]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Top Newsletter & Consultation Invitation */}
        <div className="bg-[#08383c]/90 border border-white/10 rounded-3xl p-6 sm:p-10 mb-14 shadow-2xl backdrop-blur-md">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div>
              <span className="text-[#f08a1c] text-xs font-bold tracking-widest uppercase">
                STAY INSPIRED
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 leading-tight">
                Get Exclusive Interior Trends &amp; Architectural Insights
              </h3>
              <p className="text-white/70 text-xs sm:text-sm mt-2 max-w-lg leading-relaxed">
                Subscribe to our curated design journal for bespoke space planning ideas, seasonal furniture previews, and VIP consultation privileges.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or phone number"
                className="flex-1 rounded-full px-5 py-3 text-xs sm:text-sm text-neutral-900 bg-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#f08a1c] shadow-inner"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="bg-[#f08a1c] hover:bg-[#d97712] text-neutral-950 font-bold text-xs sm:text-sm px-7 py-3 rounded-full transition-colors whitespace-nowrap shadow-md cursor-pointer"
              >
                Join Journal
              </motion.button>
            </form>
          </div>
          {statusMsg && (
            <p className="text-emerald-300 text-xs mt-3 text-center sm:text-left font-medium" role="status">
              ✓ {statusMsg}
            </p>
          )}
        </div>

        {/* 4 Feature Badges (Trust & Guarantees) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-12 mb-12 border-b border-white/10 text-xs sm:text-sm">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#f08a1c] shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white">10-Year Warranty</p>
              <p className="text-white/60 text-[11px] mt-0.5">Teak, Oak &amp; Engineered Wood</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#f08a1c] shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white">3D CAD Modeling</p>
              <p className="text-white/60 text-[11px] mt-0.5">Photo-realistic walkthroughs</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#f08a1c] shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white">White-Glove Delivery</p>
              <p className="text-white/60 text-[11px] mt-0.5">All 64 districts in Bangladesh</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#f08a1c] shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white">0% EMI Available</p>
              <p className="text-white/60 text-[11px] mt-0.5">Up to 36 months with 18 banks</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid (5 Columns) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 pb-12 text-xs sm:text-sm">
          {/* Col 1: Studio Brand & Contact */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-block text-2xl font-bold tracking-tight">
              <span className="text-white">Byte</span>
              <span className="text-[#f08a1c]">Wave</span>
              <span className="text-teal-300 text-sm ml-1 font-medium block sm:inline">Interior</span>
            </Link>
            <p className="text-white/70 mt-3 text-xs leading-relaxed max-w-xs">
              Dhaka’s premier architecture and interior design studio. We specialize in luxury residential residences, corporate headquarters, and bespoke handcrafted furnishings.
            </p>

            {/* Studio Contact Details */}
            <div className="mt-4 space-y-2 text-[11px] sm:text-xs text-white/80">
              <p className="flex items-start gap-2">
                <span className="text-[#f08a1c]">📍</span>
                <span>House 42, Road 11, Block D, Banani / Gulshan 2, Dhaka-1213</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#f08a1c]">📞</span>
                <span>+880 1711-234567 / +880 2-9881234</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#f08a1c]">✉️</span>
                <span>consult@bytewaveinterior.com</span>
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 mt-5">
              {[
                { name: "Facebook", icon: "f", href: "https://facebook.com" },
                { name: "Instagram", icon: "ig", href: "https://instagram.com" },
                { name: "LinkedIn", icon: "in", href: "https://linkedin.com" },
                { name: "Pinterest", icon: "p", href: "https://pinterest.com" },
                { name: "YouTube", icon: "▶", href: "https://youtube.com" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#f08a1c] hover:text-black flex items-center justify-center text-xs font-bold transition-all text-white/80"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Design Services */}
          <div>
            <p className="font-bold text-sm text-white mb-3 tracking-wide uppercase text-[11px] text-teal-300">
              Design Services
            </p>
            <ul className="space-y-2 text-white/70 text-xs">
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  Residential Architecture
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  Commercial &amp; Offices
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  Space Planning &amp; Layouts
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  Full Turnkey Execution
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  3D Architectural Renders
                </Link>
              </li>
              <li>
                <Link href="#collections" className="hover:text-[#f08a1c] transition-colors">
                  Kitchen &amp; Bath Remodeling
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors font-medium text-white">
                  Book On-Site Visit →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Curated Furniture */}
          <div>
            <p className="font-bold text-sm text-white mb-3 tracking-wide uppercase text-[11px] text-teal-300">
              Curated Furniture
            </p>
            <ul className="space-y-2 text-white/70 text-xs">
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Living Room Sofas &amp; Chairs
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Executive Ergonomic Desks
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Solid Burma Teak Tables
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Walnut Nightstands &amp; Storage
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Lounge Recliners &amp; Armchairs
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Custom Handcrafted Orders
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#f08a1c] transition-colors">
                  Download Catalog (PDF)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: About & Studio */}
          <div>
            <p className="font-bold text-sm text-white mb-3 tracking-wide uppercase text-[11px] text-teal-300">
              Studio &amp; Story
            </p>
            <ul className="space-y-2 text-white/70 text-xs">
              <li>
                <Link href="#why-us" className="hover:text-[#f08a1c] transition-colors">
                  About Our Architects
                </Link>
              </li>
              <li>
                <Link href="#why-us" className="hover:text-[#f08a1c] transition-colors">
                  Why Choose ByteWave
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-[#f08a1c] transition-colors">
                  Completed Projects
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-[#f08a1c] transition-colors">
                  Architectural Case Studies
                </Link>
              </li>
              <li>
                <Link href="#why-us" className="hover:text-[#f08a1c] transition-colors">
                  Sustainable Sourcing
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Careers &amp; Internships <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.5 rounded ml-1 font-semibold">Hiring</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Client Support & Policy */}
          <div>
            <p className="font-bold text-sm text-white mb-3 tracking-wide uppercase text-[11px] text-teal-300">
              Client Support
            </p>
            <ul className="space-y-2 text-white/70 text-xs">
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Consultation Booking FAQ
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Payment &amp; 0% EMI Options
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Shipping &amp; Installation
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Wood &amp; Fabric Care Guide
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Warranty Claim Procedure
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#f08a1c] transition-colors">
                  Track Project Progress
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p className="text-center sm:text-left">
            © 2026 ByteWave Interior Design Studio Ltd. Registered Trade License No. TRAD/DNCC/012948.
          </p>

          <div className="flex items-center gap-4 text-[11px]">
            <Link href="#contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="#contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="#contact" className="hover:text-white transition-colors">
              Site Map
            </Link>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            type="button"
            className="flex items-center gap-1.5 text-xs text-white/80 hover:text-[#f08a1c] transition-colors py-1 px-3 rounded-full bg-white/5 border border-white/10 cursor-pointer"
          >
            <span>Back to top</span>
            <span>↑</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
