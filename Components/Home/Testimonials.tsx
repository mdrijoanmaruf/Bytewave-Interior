"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const clientReviews = [
  {
    name: "Tanvir Ahmed",
    role: "Duplex Homeowner, Gulshan",
    initial: "T",
    review:
      "ByteWave completely redesigned our 3,200 sq.ft duplex. From architectural 3D space planning to custom fluted walnut joinery and lighting, their craftsmanship is world-class.",
  },
  {
    name: "Farhana Chowdhury",
    role: "CEO, TechNova Solutions",
    initial: "F",
    review:
      "Their commercial team delivered our 45-workstation corporate headquarters on time and within budget. Modern, ergonomic, and breathtaking aesthetics.",
  },
  {
    name: "Dr. Kazi Rahman",
    role: "Penthouse Owner, Banani",
    initial: "K",
    review:
      "Exceptional interior architecture. The bespoke kitchen cabinetry, master bedroom suite, and curated furniture pieces elevate our living experience every day.",
  },
  {
    name: "Nabila Hossain",
    role: "Residential Client, Dhanmondi",
    initial: "N",
    review:
      "From initial moodboard to turnkey handover, the team's professionalism and attention to subtle architectural details was remarkable.",
  },
  {
    name: "Mahmudul Hasan",
    role: "Managing Director, Apex Labs",
    initial: "M",
    review:
      "ByteWave transformed our executive boardroom and lounge. The bespoke conference table and acoustic ceiling design receive compliments from every visitor.",
  },
  {
    name: "Samira Karim",
    role: "Villa Owner, Uttara",
    initial: "S",
    review:
      "They harmonized contemporary minimalism with warmth. Truly the leading interior design company in Bangladesh for high-end luxury interiors.",
  },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);

  const visibleReviews = [0, 1, 2].map(
    (k) => clientReviews[(page * 3 + k) % clientReviews.length]
  );

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-wider text-teal font-semibold">
          Client Endorsements
        </p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl leading-tight text-[#111111] mt-1">
          Trusted by Homeowners &amp;
          <br />
          Corporate Leaders
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid md:grid-cols-3 gap-5 mt-8"
        >
          {visibleReviews.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="card p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-teal text-white grid place-items-center font-bold text-xs">
                    {item.initial}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#111111]">{item.name}</p>
                    <p className="text-[10px] text-gray-500">{item.role}</p>
                  </div>
                </div>
                <p className="text-xs text-[var(--muted)] mt-4 leading-relaxed">
                  “{item.review}”
                </p>
              </div>
              <p className="text-[10px] mt-4 font-medium text-[#111111]">
                <span className="text-amber mr-1">★★★★★</span> Verified Project
              </p>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-2 mt-8">
        <motion.button
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
          aria-label="Previous reviews"
          className={`w-7 h-7 rounded-full text-xs font-bold transition-colors cursor-pointer ${
            page === 0
              ? "bg-teal text-white"
              : "bg-gray-300 text-neutral-700 hover:bg-gray-400"
          }`}
        >
          ‹
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
          aria-label="Next reviews"
          className={`w-7 h-7 rounded-full text-xs font-bold transition-colors cursor-pointer ${
            page === 1
              ? "bg-teal text-white"
              : "bg-gray-300 text-neutral-700 hover:bg-gray-400"
          }`}
        >
          ›
        </motion.button>
      </div>
    </section>
  );
}
