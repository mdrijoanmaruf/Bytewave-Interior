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
      <svg className="w-3.5 h-3.5 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Commercial Spaces",
    desc: "Productive and inspiring work environments.",
    image: "/products/service-commercial.jpg",
    icon: (
      <svg className="w-3.5 h-3.5 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Space Planning",
    desc: "Smart, efficient, and purposeful layouts.",
    image: "/products/service-planning.jpg",
    icon: (
      <svg className="w-3.5 h-3.5 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: "Curated Furniture",
    desc: "Handpicked, high-quality furnishings for modern homes.",
    image: "/products/service-furniture.jpg",
    icon: (
      <svg className="w-3.5 h-3.5 text-[#0b6b73]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

export default function Collections() {
  return (
    <section id="collections" className="max-w-[1240px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20">
      <div className="grid lg:grid-cols-[280px_1fr] gap-8 xl:gap-10 items-start">
        {/* Left Column: Heading, description, and button */}
        <div className="text-left">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-800 uppercase">
            <span className="w-6 h-[2px] bg-[#0b6b73] inline-block" />
            <span>OUR EXPERTISE</span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-neutral-900 leading-tight mt-3">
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

        {/* Right 4 Services Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {services.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-3 shadow-sm border border-neutral-100 flex flex-col justify-between"
            >
              <div className="relative h-32 sm:h-36 w-full rounded-xl overflow-hidden shadow-inner">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[#e6f4f5] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-sm text-neutral-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[11px] text-neutral-500 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
