"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const services = [
  {
    title: "Residential Design",
    desc: "Comfortable, functional, and personalized living spaces.",
    image: "/products/service-residential.jpg",
    icon: (
      <svg className="w-4 h-4 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Commercial Spaces",
    desc: "Productive and inspiring work environments.",
    image: "/products/service-commercial.jpg",
    icon: (
      <svg className="w-4 h-4 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Space Planning",
    desc: "Smart, efficient, and purposeful layouts.",
    image: "/products/service-planning.jpg",
    icon: (
      <svg className="w-4 h-4 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: "Curated Furniture",
    desc: "Handpicked, high-quality furnishings for modern homes.",
    image: "/products/service-furniture.jpg",
    icon: (
      <svg className="w-4 h-4 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

export default function Collections() {
  return (
    <section id="collections" className="max-w-[1240px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-14 sm:pb-20">
      {/* Mobile Top Header (Full width on mobile matching Screen 2) */}
      <div className="text-left mb-6 lg:hidden">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-800 uppercase">
          <span className="w-8 h-[2px] bg-[#0b6b73] inline-block" />
          <span>OUR EXPERTISE</span>
        </div>
        <h2 className="font-bold text-2xl sm:text-3xl text-neutral-900 leading-tight mt-2.5">
          Designing Spaces
          <br />
          That Inspire
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 mt-2.5 leading-relaxed">
          From concept to completion, we create thoughtful, functional, and beautiful interiors tailored to your lifestyle.
        </p>
      </div>

      {/* Main Grid: Desktop side-by-side / Mobile vertical stack */}
      <div className="grid lg:grid-cols-[280px_1fr] gap-8 xl:gap-10 items-start">
        {/* Desktop Left Column */}
        <div className="hidden lg:block text-left">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-800 uppercase">
            <span className="w-8 h-[2px] bg-[#0b6b73] inline-block" />
            <span>OUR EXPERTISE</span>
          </div>
          <h2 className="font-bold text-3xl sm:text-4xl text-neutral-900 leading-tight mt-3">
            Designing Spaces
            <br />
            That Inspire
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-4 leading-relaxed">
            From concept to completion, we create thoughtful, functional, and beautiful interiors tailored to your lifestyle.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="inline-block mt-6">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              <span>View All Services</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* 4 Service Cards: On mobile horizontal rows with right circular arrow, on desktop clean grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-5">
          {services.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-3 sm:p-3.5 shadow-sm border border-neutral-100/90 flex flex-row sm:flex-col items-center sm:items-start justify-between gap-3 sm:gap-3 transition-shadow hover:shadow-md"
            >
              {/* Card Image */}
              <div className="relative w-24 h-20 sm:w-full sm:h-36 rounded-xl overflow-hidden shrink-0 shadow-inner">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100px, 25vw"
                  className="object-cover"
                />
              </div>

              {/* Card Text Content */}
              <div className="flex-1 min-w-0 sm:w-full">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-neutral-900 truncate sm:whitespace-normal">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-snug line-clamp-2">
                  {item.desc}
                </p>
              </div>

              {/* Circular Light-Teal Arrow Button (Always present on mobile matching Screen 2) */}
              <div className="w-8 h-8 rounded-full bg-[#e3eeee] text-[#0b6b73] flex items-center justify-center shrink-0 sm:self-end sm:mt-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Consultation Banner Card (Matching Screen 2 Reference) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative bg-[#06292d] rounded-3xl overflow-hidden mt-8 sm:mt-12 p-6 sm:p-8 text-white shadow-xl flex items-center justify-between"
      >
        <div className="relative z-10 max-w-md">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-wider text-[#7ec7cc] uppercase">
            <span className="w-1.5 h-3.5 bg-[#7ec7cc] inline-block rounded-full" />
            <span>READY TO TRANSFORM YOUR SPACE?</span>
          </div>
          <h3 className="font-bold text-xl sm:text-2xl lg:text-3xl leading-tight mt-2 text-white">
            Book a Consultation
            <br />
            with Our Experts
          </h3>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="mt-4 sm:mt-5 inline-block">
            <Link
              href="#contact"
              className="bg-white hover:bg-neutral-100 text-neutral-900 text-xs sm:text-sm font-semibold px-5 py-2.5 sm:py-3 rounded-full inline-flex items-center gap-2 shadow-md transition-colors"
            >
              <svg className="w-4 h-4 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
              </svg>
              <span>Book Consultation</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Right Decorative Plant & Wood Slat Asset */}
        <div className="absolute right-0 top-0 bottom-0 w-28 xs:w-36 sm:w-48 md:w-60 overflow-hidden pointer-events-none">
          <Image
            src="/products/consultation-plant.jpg"
            alt="Interior Consulting"
            fill
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06292d] via-[#06292d]/50 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
