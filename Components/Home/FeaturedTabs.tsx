"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Tab items matching original HTML with real images
const tabsData = [
  {
    name: "Royal office chair 58c red color",
    image: "/products/royal-office-chair.jpg",
  },
  {
    name: "Wooden shelf cabinet 24c",
    image: "/products/oak-storage-cabinet.jpg",
  },
  {
    name: "Velvet lounge chair 12b",
    image: "/products/velvet-lounge-chair.jpg",
  },
  {
    name: "Teal accent armchair 40d",
    image: "/products/teal-accent-armchair.jpg",
  },
  {
    name: "Oak side table 09a",
    image: "/products/folding-side-table.jpg",
  },
  {
    name: "Round dining table 77k",
    image: "/products/round-coffee-table.jpg",
  },
];

const tabLabels = ["Best Seller", "New Arrivals", "Most Viewed"];

export default function FeaturedTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const [addedNames, setAddedNames] = useState<string[]>([]);

  const handleAddToCart = (name: string) => {
    setAddedNames((prev) => [...prev, name]);
    const cartEl = document.getElementById("cartCount");
    if (cartEl) {
      const current = parseInt(cartEl.textContent || "0", 10);
      cartEl.textContent = (current + 1).toString();
    }
    setTimeout(() => {
      setAddedNames((prev) => prev.filter((item) => item !== name));
    }, 1200);
  };

  const visibleItems = [0, 1].map(
    (k) => tabsData[(activeTab * 2 + k) % tabsData.length]
  );

  return (
    <section
      id="blog"
      className="max-w-[1200px] mx-auto px-5 pb-20 grid lg:grid-cols-[260px_1fr] gap-6 items-start"
    >
      {/* Left Special Card with Image */}
      <div className="card p-6 bg-[#eee9e0] text-[#111111] flex flex-col justify-between items-center text-center min-h-[280px] overflow-hidden">
        <div className="relative w-full h-32 rounded-xl overflow-hidden mb-3 shadow-sm">
          <Image
            src="/products/fancy-sofa-set.jpg"
            alt="Fancy Sofa Set"
            fill
            sizes="260px"
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="font-serif font-semibold text-xl text-[#111111]">
            Fancy Sofa set
          </h3>
          <p className="text-[11px] text-[var(--muted)] mt-1 leading-relaxed">
            We believe that quality furniture should.
          </p>
        </div>
        <Link
          href="#products"
          className="inline-block mt-4 bg-black hover:bg-neutral-800 text-white text-[11px] font-medium px-5 py-2 rounded-full transition-colors shadow-sm"
        >
          Shop Now
        </Link>
      </div>

      {/* Right Tabbed Section */}
      <div>
        {/* Tab Headers */}
        <div
          role="tablist"
          className="flex gap-6 text-sm font-medium border-b border-black/10"
        >
          {tabLabels.map((label, index) => (
            <button
              key={index}
              role="tab"
              type="button"
              aria-selected={activeTab === index}
              onClick={() => setActiveTab(index)}
              className={`pb-2.5 transition-colors relative cursor-pointer ${
                activeTab === index
                  ? "text-amber font-semibold border-b-2 border-amber"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab Cards Grid with Real Images */}
        <div className="grid sm:grid-cols-2 gap-4 mt-5">
          {visibleItems.map((item, i) => (
            <div
              key={i}
              className="card p-3.5 flex gap-3.5 items-center justify-between"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#f6f1ea] shadow-sm">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-neutral-800 line-clamp-1">
                  {item.name}
                </p>
                <p className="text-xs font-semibold text-black mt-1">$90.00</p>
              </div>
              <button
                type="button"
                onClick={() => handleAddToCart(item.name)}
                aria-label={`Add ${item.name} to cart`}
                className="w-7 h-7 rounded-full bg-teal hover:bg-[#085258] text-white text-xs grid place-items-center shrink-0 transition-colors shadow-sm font-bold"
              >
                {addedNames.includes(item.name) ? "✓" : "+"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
