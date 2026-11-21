"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function DiscountBanner() {
  return (
    <section className="max-w-[1000px] mx-auto px-5 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="rounded-2xl overflow-hidden relative flex items-center justify-between p-8 sm:p-12 min-h-[220px] bg-[#06292d] shadow-xl"
      >
        <div className="text-white z-10 max-w-md">
          <p className="text-[11px] font-semibold tracking-wider text-amber uppercase">
            Complimentary Design Consultation
          </p>
          <h2 className="font-serif font-semibold text-3xl sm:text-4xl leading-tight mt-1 text-white">
            Ready to Transform
            <br />
            Your Home or Office?
          </h2>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mt-5"
          >
            <Link
              href="#contact"
              className="inline-block bg-amber hover:bg-[#d97712] text-black text-xs font-semibold px-6 py-2.5 rounded-full transition-colors shadow-sm"
            >
              Book a Consultation
            </Link>
          </motion.div>
        </div>

        {/* Decorative Sofa & Lamp Illustration */}
        <motion.svg
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden sm:block shrink-0"
          width="260"
          height="190"
          viewBox="0 0 260 190"
          aria-hidden="true"
        >
          <path
            d="M150 10l50-10 6 150"
            stroke="#c9a74a"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M70 60q-20 50 10 85h110q20-40-10-80-40-25-110-5z"
            fill="#f0c320"
          />
          <rect x="60" y="85" width="26" height="60" rx="12" fill="#a8681e" />
          <rect x="185" y="85" width="26" height="60" rx="12" fill="#a8681e" />
          <path
            d="M95 145l-6 35M180 145l8 35"
            stroke="#a8681e"
            strokeWidth="6"
          />
          <path d="M40 90q-10-30 10-50 10 20 5 50z" fill="#3c8a45" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
