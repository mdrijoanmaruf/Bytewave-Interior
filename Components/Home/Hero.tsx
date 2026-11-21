"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Hero() {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    const cartEl = document.getElementById("cartCount");
    if (cartEl) {
      const current = parseInt(cartEl.textContent || "0", 10);
      cartEl.textContent = (current + 1).toString();
    }
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section className="relative overflow-x-clip pb-28 lg:pb-32">
      {/* Background split: Dark teal on desktop right 36%, Topo pattern on the left */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[36%] bg-[#06292d] hidden lg:block pointer-events-none" />
      <div className="topo absolute inset-y-0 left-0 right-0 lg:right-[36%] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-6 items-center pt-8 lg:pt-16 pb-20 lg:pb-28">
          {/* Hero Left Content */}
          <div className="relative z-10 text-black lg:text-[var(--ink)]">
            <p className="text-sm tracking-wide">
              MEGA SALE <span className="text-red-500 font-medium ml-1">UPTO 75%</span>
            </p>
            <h1 className="font-serif font-semibold text-5xl sm:text-6xl lg:text-[76px] leading-[1.08] mt-4">
              Find Your Signature Seat
            </h1>
            <p className="mt-8 text-[15px] leading-6 text-[#333333]">
              Trending or Best-Selling furniture items
              <br />
              Product Collection
            </p>
            <Link
              href="#products"
              className="inline-block mt-8 bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-neutral-800 transition-colors shadow-sm"
            >
              Shop Now
            </Link>
          </div>

          {/* Hero Right Visuals */}
          <div className="relative h-[480px] flex justify-center lg:justify-start items-center">
            {/* Arched Illustration */}
            <div
              className="arch relative w-[300px] sm:w-[330px] h-[470px] bg-gradient-to-b from-[#faf0e7] to-[#efd6c4] overflow-hidden shadow-2xl"
              style={{ borderRadius: "165px" }}
            >
              {/* Hanging lamps & armchair SVG */}
              <svg
                viewBox="0 0 330 470"
                className="absolute inset-0 fx w-full h-full"
                aria-hidden="true"
              >
                <line x1="125" y1="0" x2="125" y2="55" stroke="#222" />
                <line x1="215" y1="0" x2="215" y2="130" stroke="#222" />
                <path d="M85 100q40-60 80 0z" fill="#d38a59" />
                <path d="M95 100q30-45 60 0" stroke="#b86d3c" fill="none" />
                <path d="M190 190q25-50 50 0z" fill="#d38a59" />

                {/* Armchair layers */}
                <ellipse cx="165" cy="452" rx="112" ry="11" fill="rgba(0,0,0,.14)" />
                <path
                  d="M40 330q-20-90 60-110 80-30 150 10 50 30 20 100l-20 30H70z"
                  fill="url(#gPink)"
                />
                <path
                  d="M65 300q15-60 90-65 70 0 95 50l-10 60H75z"
                  fill="url(#gPink2)"
                />
                <path
                  d="M110 255q30-30 60-10l-10 50q-40 10-60-5z"
                  fill="url(#gFab)"
                />
                <path
                  d="M45 360q100 70 230 0l-8 30q-100 55-215 0z"
                  fill="url(#gWood)"
                />
                <path
                  d="M85 385l-12 70M240 385l22 70"
                  stroke="#9a6030"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Happy Customer Stats Badge */}
            <div
              className="absolute right-0 lg:-right-4 bottom-0 w-[200px] border border-white/20 rounded-xl p-4 text-white hidden sm:block shadow-xl z-20"
              style={{ background: "#143f43" }}
            >
              <p className="text-3xl font-semibold">12M+</p>
              <p className="text-sm text-white/80">Happy Customer</p>
              <div className="border-t border-white/20 mt-3 pt-3 flex -space-x-2">
                <span className="w-7 h-7 rounded-full bg-[#f08a1c] border-2 border-white inline-block" />
                <span className="w-7 h-7 rounded-full bg-rose-300 border-2 border-white inline-block" />
                <span className="w-7 h-7 rounded-full bg-sky-300 border-2 border-white inline-block" />
                <span className="w-7 h-7 rounded-full bg-emerald-300 border-2 border-white inline-block" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating Product Card */}
        <div className="card absolute left-5 bottom-[-60px] w-[390px] max-w-[calc(100%-2.5rem)] p-3 flex gap-4 items-center z-30">
          <div className="relative w-[92px] h-[92px] rounded-xl overflow-hidden bg-[#fbe3e3] shrink-0 shadow-inner">
            <Image
              src="/products/wooden-kids-reading-table.jpg"
              alt="Wooden Kids Reading Table-HKRTH-304"
              fill
              sizes="92px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[#f08a1c] text-xs">
              ★★★<span className="text-gray-300">★★</span>
            </p>
            <p className="text-[15px] leading-5 font-medium line-clamp-2 mt-0.5">
              Wooden Kids Reading Table-HKRTH-304
            </p>
            <p className="font-semibold mt-2">$90.00</p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            data-add
            aria-label="Add to cart"
            className="self-end w-9 h-9 rounded-full bg-[#0b6b73] hover:bg-[#085258] text-white grid place-items-center transition-colors shrink-0 shadow-sm"
          >
            {added ? (
              <span className="text-xs font-bold">✓</span>
            ) : (
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="12" height="9" rx="2" />
                <path d="M5 5a3 3 0 016 0" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
