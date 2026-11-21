"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

const products = [
  {
    name: "Teakwood Deck Lounge Chair",
    image: "/products/teak-deck-chair.jpg",
    price: "৳22,500",
    originalPrice: "৳26,000",
    isNew: false,
    category: "Lounge Seating",
  },
  {
    name: "Solid Walnut Floating Nightstand",
    image: "/products/walnut-nightstand.jpg",
    price: "৳16,500",
    originalPrice: "৳19,000",
    isNew: false,
    category: "Bedroom Joinery",
  },
  {
    name: "Folding Accent Side Table",
    image: "/products/folding-side-table.jpg",
    price: "৳12,800",
    originalPrice: "৳15,000",
    isNew: false,
    category: "Custom Accents",
  },
  {
    name: "Fluted Oak Storage Credenza",
    image: "/products/oak-storage-cabinet.jpg",
    price: "৳36,000",
    originalPrice: "৳42,000",
    isNew: false,
    category: "Cabinetry",
  },
  {
    name: "Tiered Architectural Display Shelf",
    image: "/products/ladder-shelf-rack.jpg",
    price: "৳18,500",
    originalPrice: "৳22,000",
    isNew: true,
    category: "Wall Storage",
  },
  {
    name: "Scandinavian Linen Armchair",
    image: "/products/linen-lounge-chair.jpg",
    price: "৳24,000",
    originalPrice: "৳28,000",
    isNew: true,
    category: "Living Seating",
  },
  {
    name: "Sculptural Brass Table Lamp",
    image: "/products/table-lamp-stand.jpg",
    price: "৳8,500",
    originalPrice: "৳11,000",
    isNew: true,
    category: "Ambient Lighting",
  },
  {
    name: "Marble Top Round Coffee Table",
    image: "/products/round-coffee-table.jpg",
    price: "৳27,500",
    originalPrice: "৳32,000",
    isNew: true,
    category: "Centerpieces",
  },
];

export default function ProductGrid() {
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const handleAddToCart = (id: number) => {
    setAddedIds((prev) => [...prev, id]);
    const cartEl = document.getElementById("cartCount");
    if (cartEl) {
      const current = parseInt(cartEl.textContent || "0", 10);
      cartEl.textContent = (current + 1).toString();
    }
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((item) => item !== id));
    }, 1200);
  };

  return (
    <section id="products" className="max-w-[1200px] mx-auto px-5 pb-16">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <p className="text-xs uppercase tracking-wider text-teal font-semibold">
          Curated Interior Elements
        </p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#111111] mt-1">
          Signature Interior Furniture
        </h2>
        <p className="text-sm text-[var(--muted)] mt-2 leading-relaxed">
          Bespoke furnishings custom-engineered and fabricated by our interior studio to harmonize with modern architectural aesthetics.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((product, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="card p-3 sm:p-4 relative flex flex-col justify-between"
          >
            {/* Real Product Image */}
            <div className="relative h-36 sm:h-44 w-full rounded-xl overflow-hidden bg-gradient-to-b from-[#f6f1ea] to-[#e9e1d5]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Product Details */}
            <div className="mt-3 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] text-teal font-medium uppercase tracking-wide">
                  {product.category}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#111111] line-clamp-1 mt-0.5">
                  {product.name}
                </p>
                <p className="text-[9px] sm:text-[10px] text-amber mt-0.5">
                  ★★★★<span className="text-gray-300">★</span>{" "}
                  <span className="text-gray-400 font-sans">(Custom Crafted)</span>
                </p>
                <p className="text-xs mt-1.5 text-neutral-800">
                  <s className="text-gray-400 mr-1.5">
                    {product.originalPrice}
                  </s>
                  <b className="font-semibold text-black">{product.price}</b>
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={() => handleAddToCart(i)}
                aria-label={`Add ${product.name} to project`}
                className="mt-3 text-[10px] border border-black/10 rounded px-2.5 py-1.5 hover:bg-teal hover:text-white transition-colors self-start font-medium cursor-pointer"
              >
                {addedIds.includes(i) ? "✓ Added to Project" : "Add to Project"}
              </motion.button>
            </div>

            {/* New badge for items index > 3 */}
            {product.isNew && (
              <span className="absolute top-3 right-3 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm z-10">
                New Design
              </span>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
