"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  return (
    <header className="relative w-full z-40">
      {/* Background: Teal-dark on desktop right 36%, Topo pattern on the left */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[36%] bg-[#06292d] hidden lg:block pointer-events-none" />
      <div className="topo absolute inset-y-0 left-0 right-0 lg:right-[36%] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5">
        <nav className="flex items-center justify-between py-6 gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-semibold text-3xl tracking-tight text-[#0b6b73]"
          >
            Byte<span className="text-[#f08a1c]">Wave</span>
            <span className="sr-only"> Interior</span>
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex gap-9 text-sm text-black lg:text-[var(--ink)] font-medium">
            <li>
              <Link href="/" className="hover:text-[#f08a1c] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#products"
                className="text-[#f08a1c] hover:opacity-80 transition-opacity"
              >
                Shop ▾
              </Link>
            </li>
            <li>
              <Link
                href="#collections"
                className="hover:text-[#f08a1c] transition-colors"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="hover:text-[#f08a1c] transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="#blog"
                className="hover:text-[#f08a1c] transition-colors"
              >
                Blog ▾
              </Link>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              aria-label="Search"
              className="w-9 h-9 grid place-items-center rounded-full bg-white/20 lg:bg-white/10 lg:text-white text-[#0b6b73] transition-colors"
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="8" cy="8" r="6" />
                <path d="M13 13l4 4" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              aria-label="Cart"
              className="relative w-9 h-9 grid place-items-center rounded-full bg-white/20 lg:bg-white/10 lg:text-white text-[#0b6b73] transition-colors"
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="6" width="12" height="10" rx="2" />
                <path d="M6 6a3 3 0 016 0" />
              </svg>
              <span
                id="cartCount"
                className="absolute -top-1 -right-1 bg-[#f08a1c] text-[9px] text-white w-4 h-4 rounded-full grid place-items-center font-bold"
              >
                {cartCount}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              aria-label="Wishlist"
              className="hidden sm:grid w-9 h-9 place-items-center rounded-full bg-white/20 lg:bg-white/10 lg:text-white text-[#0b6b73] transition-colors text-sm"
            >
              ♡
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link
                href="#contact"
                className="bg-[#0b6b73] text-white text-sm px-5 py-2.5 rounded-full hover:bg-[#085258] transition-colors shadow-sm whitespace-nowrap block"
              >
                Get Started
              </Link>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-9 h-9 grid place-items-center rounded-full bg-white/25 text-[#0b6b73]"
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileMenuOpen ? (
                  <path d="M4 4l12 12M4 16L16 4" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" />
                )}
              </svg>
            </motion.button>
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
              className="md:hidden overflow-hidden pb-5 pt-2 border-t border-black/5"
            >
              <ul className="flex flex-col gap-3 text-sm font-medium">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#f08a1c]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="#products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-[#f08a1c]"
                  >
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    href="#collections"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#f08a1c]"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#f08a1c]"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="#blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#f08a1c]"
                  >
                    Blog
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
