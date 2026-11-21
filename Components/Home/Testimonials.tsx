"use client";

import { useState } from "react";

const customerNames = [
  "Tom Nguyen",
  "Amira Rahman",
  "Daniel Carter",
  "Sara Ahmed",
  "Lina Perera",
  "Marco Silva",
];

export default function Testimonials() {
  const [page, setPage] = useState(0);

  const visibleCustomers = [0, 1, 2].map(
    (k) => customerNames[(page * 3 + k) % customerNames.length]
  );

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-12">
      <h2 className="font-serif font-semibold text-3xl sm:text-4xl leading-tight text-[#111111]">
        Trusted by Thousands of
        <br />
        Happy Customers
      </h2>

      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {visibleCustomers.map((name, i) => (
          <div key={i} className="card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-amber/70 grid place-items-center text-white font-bold text-xs">
                  {name[0]}
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#111111]">{name}</p>
                  <p className="text-[10px] text-gray-400">Customer</p>
                </div>
              </div>
              <p className="text-xs text-[var(--muted)] mt-4 leading-relaxed">
                “Our customers love the quality, comfort, and design of our
                furniture. See what they say about their experience.”
              </p>
            </div>
            <p className="text-[10px] mt-4 font-medium text-[#111111]">
              <span className="text-amber mr-1">★★★★★</span> 5.0 Review
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        <button
          type="button"
          onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
          aria-label="Previous reviews"
          className={`w-7 h-7 rounded-full text-xs font-bold transition-colors ${
            page === 0
              ? "bg-teal text-white"
              : "bg-gray-300 text-neutral-700 hover:bg-gray-400"
          }`}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => setPage((prev) => (prev === 0 ? 1 : 0))}
          aria-label="Next reviews"
          className={`w-7 h-7 rounded-full text-xs font-bold transition-colors ${
            page === 1
              ? "bg-teal text-white"
              : "bg-gray-300 text-neutral-700 hover:bg-gray-400"
          }`}
        >
          ›
        </button>
      </div>
    </section>
  );
}
