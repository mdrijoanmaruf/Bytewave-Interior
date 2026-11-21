"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "pt-3 pb-2.5 px-4 sm:px-6"
          : "pt-5 sm:pt-6 pb-2 px-4 sm:px-6"
      }`}
    >
      {/* Background split behind header matching hero only when at top */}
      <div
        className={`absolute inset-y-0 right-0 w-full lg:w-[42%] xl:w-[38%] bg-[#08383c] hidden md:block pointer-events-none transition-opacity duration-300 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        className={`absolute inset-y-0 left-0 right-0 lg:right-[42%] xl:right-[38%] bg-[#f7f9f9] pointer-events-none transition-opacity duration-300 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Floating White Pill Container */}
      <div className="relative max-w-[1240px] mx-auto">
        <nav
          className={`bg-white/95 backdrop-blur-md rounded-full px-4 sm:px-6 transition-all duration-300 flex items-center justify-between gap-4 ${
            isScrolled
              ? "py-2 sm:py-2.5 shadow-lg border border-neutral-200/90"
              : "py-2.5 shadow-sm border border-neutral-100/80"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-bold text-2xl tracking-tight text-[#0b6b73] shrink-0"
          >
            Byte<span className="text-[#f08a1c]">Wave</span>
            <span className="sr-only"> Interior Design Studio</span>
          </Link>

          {/* Navigation Links */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-medium text-neutral-700">
            <li>
              <Link
                href="/"
                className="bg-[#e6f4f5] text-[#0b6b73] px-3.5 py-1.5 rounded-full font-semibold transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#collections"
                className="hover:text-black transition-colors flex items-center gap-1"
              >
                Spaces &amp; Architecture
                <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="#products"
                className="hover:text-black transition-colors"
              >
                Curated Furniture
              </Link>
            </li>
            <li>
              <Link
                href="#blog"
                className="hover:text-black transition-colors"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="#why-us"
                className="hover:text-black transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="hover:text-black transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              aria-label="Search"
              className="w-8 h-8 rounded-full grid place-items-center text-neutral-700 hover:text-black transition-colors"
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </motion.button>

            {/* Cart / Bag */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              aria-label="Cart"
              className="relative w-8 h-8 rounded-full grid place-items-center text-neutral-700 hover:text-black transition-colors"
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <span
                id="cartCount"
                className="absolute -top-1 -right-1 bg-[#f08a1c] text-[9px] text-white w-4 h-4 rounded-full grid place-items-center font-bold"
              >
                {cartCount}
              </span>
            </motion.button>

            {/* Consultation CTA (Visible on tablet & desktop) */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="hidden sm:block">
              <Link
                href="#contact"
                className="bg-[#0b5c63] hover:bg-[#07474c] text-white text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                  <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                  <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                  <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                </svg>
                <span>Book Consultation</span>
              </Link>
            </motion.div>

            {/* Mobile Menu Toggle (3 equal horizontal bars matching reference) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-8 h-8 rounded-full grid place-items-center text-neutral-900"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown with AnimatePresence */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden mt-2 bg-white rounded-2xl shadow-xl border border-neutral-100 p-4"
            >
              <ul className="flex flex-col gap-2.5 text-sm font-medium">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg bg-[#e6f4f5] text-[#0b6b73] font-semibold"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="#collections"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg hover:bg-neutral-50 text-neutral-700"
                  >
                    Spaces &amp; Architecture
                  </Link>
                </li>
                <li>
                  <Link
                    href="#products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg hover:bg-neutral-50 text-neutral-700"
                  >
                    Curated Furniture
                  </Link>
                </li>
                <li>
                  <Link
                    href="#blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg hover:bg-neutral-50 text-neutral-700"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="#why-us"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg hover:bg-neutral-50 text-neutral-700"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 px-3 rounded-lg hover:bg-neutral-50 text-neutral-700"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
