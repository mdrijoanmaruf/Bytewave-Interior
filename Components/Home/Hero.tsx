"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative overflow-x-clip pt-6 sm:pt-10 pb-16 lg:pb-24">
            {/* Background split: Deep architectural dark teal on the right, soft off-white on the left */}
            <div className="absolute inset-y-0 right-0 w-full lg:w-[42%] xl:w-[38%] bg-[#08383c] hidden md:block pointer-events-none" />
            <div className="absolute inset-y-0 left-0 right-0 lg:right-[42%] xl:right-[38%] bg-[#f7f9f9] pointer-events-none" />

            <div className="relative max-w-[1240px] mx-auto px-5 sm:px-6">
                <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-4 items-center">
                    {/* Hero Left Content */}
                    <div className="relative z-10 text-left pt-2 sm:pt-4">
                        {/* Eyebrow Tag */}
                        <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-wider text-neutral-700 uppercase">
                            <span>INTERIOR DESIGN STUDIO</span>
                            <span className="text-neutral-400">•</span>
                            <span className="text-[#0b6b73]">BESPOKE SPACES</span>
                            <span className="w-6 sm:w-8 h-[1.5px] bg-neutral-400 inline-block ml-1" />
                        </div>

                        {/* Main Headline */}
                        <h1 className="font-bold text-[30px] sm:text-[36px] lg:text-[40px] xl:text-[44px] leading-[1.14] text-neutral-900 mt-3 tracking-tight">
                            Crafting
                            <br />
                            Signature Spaces
                            <br />
                            for{" "}
                            <span className="relative inline-block text-[#0b6b73]">
                                Modern Living
                                {/* Amber curved brush stroke underline */}
                                <svg
                                    viewBox="0 0 240 16"
                                    fill="none"
                                    className="absolute -bottom-1 left-0 w-full h-2.5 text-[#f08a1c]"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M3 12C60 3 180 2 237 10"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm md:text-[15px] leading-relaxed text-neutral-600 max-w-md">
                            Full-service residential and commercial interior architecture,
                            space planning, and bespoke handcrafted furnishings.
                        </p>

                        {/* Two Action Buttons - Full-width stacked on mobile, inline on desktop */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-6 sm:mt-8">
                            <div className="w-full sm:w-auto">
                                <Link
                                    href="#collections"
                                    className="w-full sm:w-auto bg-[#0b5c63] hover:bg-[#07474c] text-white text-xs sm:text-sm font-semibold py-3 sm:py-3.5 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
                                >
                                    <span>Explore Spaces</span>
                                    <span>→</span>
                                </Link>
                            </div>
                            <div className="w-full sm:w-auto">
                                <Link
                                    href="#contact"
                                    className="w-full sm:w-auto bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 text-xs sm:text-sm font-semibold py-3 sm:py-3.5 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
                                >
                                    <svg className="w-4 h-4 text-[#0b5c63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                                        <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                                        <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                                    </svg>
                                    <span>Book Consultation</span>
                                </Link>
                            </div>
                        </div>

                        {/* Three Stats Counters (Desktop view inside left column) */}
                        <div className="hidden lg:flex flex-wrap items-center gap-6 sm:gap-8 mt-10 pt-7 border-t border-black/5">
                            {/* Stat 1 */}
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 flex items-center justify-center text-[#0b6b73] shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-base sm:text-lg text-neutral-900 leading-tight">1,200+</p>
                                    <p className="text-[11px] text-neutral-500 font-medium">Spaces</p>
                                </div>
                            </div>

                            {/* Stat 2 */}
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 flex items-center justify-center text-[#0b6b73] shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-base sm:text-lg text-neutral-900 leading-tight">500+</p>
                                    <p className="text-[11px] text-neutral-500 font-medium">Happy Clients</p>
                                </div>
                            </div>

                            {/* Stat 3 */}
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 flex items-center justify-center text-[#0b6b73] shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-base sm:text-lg text-neutral-900 leading-tight">10+</p>
                                    <p className="text-[11px] text-neutral-500 font-medium">Years</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Right Visuals - Grand Architectural Arch & Video Card */}
                    <div className="relative flex justify-center lg:justify-start items-center mt-8 lg:mt-0">
                        {/* Mobile Background Dark Teal Accent Shape (Screen 1 Reference) */}
                        <div className="absolute right-0 top-10 w-36 xs:w-44 h-64 xs:h-72 bg-[#08383c] rounded-tl-[140px] pointer-events-none lg:hidden z-0" />

                        {/* The Grand Architectural Arch */}
                        <div
                            className="relative z-10 w-[285px] xs:w-[320px] sm:w-[380px] lg:w-[450px] xl:w-[480px] h-[340px] xs:h-[380px] sm:h-[450px] lg:h-[530px] xl:h-[560px] overflow-hidden shadow-2xl border-4 sm:border-[6px] border-white/95"
                            style={{ borderRadius: "200px 200px 0 0" }}
                        >
                            <Image
                                src="/products/hero-arch-interior.jpg"
                                alt="Interior Architecture Living Room Project"
                                fill
                                priority
                                quality={95}
                                sizes="(max-width: 640px) 380px, (max-width: 1024px) 450px, 480px"
                                className="object-cover object-center transition-transform duration-700 hover:scale-105"
                            />
                        </div>

                        {/* Floating "Watch Our Design Story" Card (Separated position from hover to prevent jitter) */}
                        <div className="absolute left-2 xs:left-4 sm:left-auto sm:-right-4 lg:-right-6 bottom-3 sm:bottom-auto sm:top-[55%] sm:-translate-y-1/2 z-20">
                            <div className="bg-white rounded-2xl p-2.5 sm:p-3 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 max-w-[205px] sm:max-w-[215px] border border-neutral-100 hover:border-neutral-200 cursor-pointer">
                                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 shadow-inner">
                                    <Image
                                        src="/products/story-video-thumb.jpg"
                                        alt="Watch Our Design Story"
                                        fill
                                        quality={95}
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                                        <div className="w-6 h-6 rounded-full bg-white/95 grid place-items-center text-[#0b5c63] text-[9px] shadow-sm font-bold pl-0.5">
                                            ▶
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-neutral-900 leading-tight">
                                        Watch Our
                                        <br />
                                        Design Story
                                    </p>
                                    <p className="text-[10px] text-neutral-500 mt-1 font-medium">1:45 Min</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Three Stats Counters (Mobile view below the Arch Image, matching Screen 1) */}
                    <div className="lg:hidden relative z-10 bg-white rounded-2xl shadow-sm border border-neutral-100 p-4 mt-4 grid grid-cols-3 divide-x divide-neutral-100 text-center">
                        {/* Stat 1 */}
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-7 h-7 flex items-center justify-center text-[#0b6b73]">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <p className="font-bold text-sm text-neutral-900 leading-tight">1,200+</p>
                            <p className="text-[10px] text-neutral-500 font-medium">Spaces</p>
                        </div>

                        {/* Stat 2 */}
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-7 h-7 flex items-center justify-center text-[#0b6b73]">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <p className="font-bold text-sm text-neutral-900 leading-tight">500+</p>
                            <p className="text-[10px] text-neutral-500 font-medium">Happy Clients</p>
                        </div>

                        {/* Stat 3 */}
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-7 h-7 flex items-center justify-center text-[#0b6b73]">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                </svg>
                            </div>
                            <p className="font-bold text-sm text-neutral-900 leading-tight">10+</p>
                            <p className="text-[10px] text-neutral-500 font-medium">Years</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
