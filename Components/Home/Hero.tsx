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
    <section className="relative overflow-x-clip pb-24 sm:pb-28 lg:pb-32">
      {/* Background split: Dark teal on desktop right 36%, Topo pattern on the left */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[36%] bg-[#06292d] hidden lg:block pointer-events-none" />
      <div className="topo absolute inset-y-0 left-0 right-0 lg:right-[36%] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-5">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-6 items-center pt-6 sm:pt-8 lg:pt-16 pb-16 sm:pb-20 lg:pb-28">
          {/* Hero Left Content */}
          <div className="relative z-10 text-black lg:text-[var(--ink)] text-left">
            <p className="text-xs sm:text-sm tracking-wide font-medium">
              MEGA SALE <span className="text-red-500 font-semibold ml-1">UPTO 75%</span>
            </p>
            <h1 className="font-serif font-semibold text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[76px] leading-[1.12] sm:leading-[1.08] mt-3 sm:mt-4">
              Find Your Signature Seat
            </h1>
            <p className="mt-4 sm:mt-8 text-sm sm:text-[15px] leading-relaxed text-[#333333] max-w-lg">
              Trending or Best-Selling furniture items
              <br />
              Product Collection
            </p>
            <Link
              href="#products"
              className="inline-block mt-6 sm:mt-8 bg-black text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full hover:bg-neutral-800 transition-colors shadow-sm active:scale-95"
            >
              Shop Now
            </Link>
          </div>

          {/* Hero Right Visuals */}
          <div className="relative h-[380px] xs:h-[420px] sm:h-[480px] flex justify-center lg:justify-start items-center mt-2 lg:mt-0">
            {/* Arched Hero Image Showcase */}
            <div
              className="arch relative w-[250px] xs:w-[280px] sm:w-[330px] h-[360px] xs:h-[410px] sm:h-[470px] bg-gradient-to-b from-[#faf0e7] to-[#efd6c4] overflow-hidden shadow-2xl"
              style={{ borderRadius: "165px" }}
            >
              <Image
                src="/products/hero-showcase.jpg"
                alt="Luxury Modern Interior Furniture"
                fill
                priority
                sizes="(max-width: 640px) 280px, 330px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Happy Customer Stats Badge */}
            <div
              className="absolute right-1 xs:right-4 sm:right-0 lg:-right-4 bottom-2 sm:bottom-0 w-[145px] xs:w-[165px] sm:w-[200px] border border-white/20 rounded-xl p-2.5 xs:p-3 sm:p-4 text-white shadow-xl z-20 backdrop-blur-sm"
              style={{ background: "rgba(20, 63, 67, 0.95)" }}
            >
              <p className="text-xl xs:text-2xl sm:text-3xl font-semibold">12M+</p>
              <p className="text-[11px] xs:text-xs sm:text-sm text-white/80">Happy Customer</p>
              <div className="border-t border-white/20 mt-2 sm:mt-3 pt-2 sm:pt-3 flex -space-x-1.5 sm:-space-x-2">
                <span className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 rounded-full bg-[#f08a1c] border-2 border-white inline-block" />
                <span className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 rounded-full bg-rose-300 border-2 border-white inline-block" />
                <span className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 rounded-full bg-sky-300 border-2 border-white inline-block" />
                <span className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-300 border-2 border-white inline-block" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating Product Card */}
        <div className="card absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-5 bottom-[-45px] sm:bottom-[-60px] w-[calc(100%-2rem)] max-w-[390px] p-2.5 sm:p-3 flex gap-3 sm:gap-4 items-center z-30">
          <div className="relative w-[72px] h-[72px] sm:w-[92px] sm:h-[92px] rounded-xl overflow-hidden bg-[#fbe3e3] shrink-0 shadow-inner">
            <Image
              src="/products/wooden-kids-reading-table.jpg"
              alt="Wooden Kids Reading Table-HKRTH-304"
              fill
              sizes="(max-width: 640px) 72px, 92px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[#f08a1c] text-[11px] sm:text-xs">
              ★★★<span className="text-gray-300">★★</span>
            </p>
            <p className="text-xs xs:text-[13px] sm:text-[15px] leading-tight sm:leading-5 font-medium line-clamp-2 mt-0.5 text-[#111111]">
              Wooden Kids Reading Table-HKRTH-304
            </p>
            <p className="font-semibold text-xs xs:text-sm sm:text-base mt-1 sm:mt-2 text-black">$90.00</p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            data-add
            aria-label="Add to cart"
            className="self-end w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0b6b73] hover:bg-[#085258] text-white grid place-items-center transition-colors shrink-0 shadow-sm active:scale-95"
          >
            {added ? (
              <span className="text-xs font-bold">✓</span>
            ) : (
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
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
