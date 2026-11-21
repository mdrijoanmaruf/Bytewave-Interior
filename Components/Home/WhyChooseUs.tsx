"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const [customerCount, setCustomerCount] = useState(0);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    // Animate stats numbers smoothly
    const customerTimer = setInterval(() => {
      setCustomerCount((prev) => {
        if (prev >= 50) {
          clearInterval(customerTimer);
          return 50;
        }
        return prev + 2;
      });
    }, 40);

    const productTimer = setInterval(() => {
      setProductCount((prev) => {
        if (prev >= 8) {
          clearInterval(productTimer);
          return 8;
        }
        return prev + 1;
      });
    }, 70);

    return () => {
      clearInterval(customerTimer);
      clearInterval(productTimer);
    };
  }, []);

  return (
    <section className="relative max-w-[1200px] mx-auto px-5 py-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* Left Information */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif font-semibold text-3xl sm:text-4xl leading-tight text-[#111111]">
            What Makes Us
            <br />
            Different?
          </h2>
          <p className="text-xs sm:text-sm text-[var(--muted)] max-w-sm mt-4 leading-relaxed">
            We believe that quality furniture should be stylish, durable, and
            affordable. With a focus on craftsmanship, modern design and
            customer satisfaction, we bring you the best selection to
            transform your space effortlessly.
          </p>

          <div className="flex gap-4 mt-8">
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="bg-teal text-white rounded-xl p-4 w-40 h-36 flex flex-col justify-between shadow-md"
            >
              <span className="text-xs font-medium opacity-90">• Happy Customer</span>
              <span className="text-3xl font-semibold">{customerCount}k+</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="card p-4 w-40 h-36 flex flex-col justify-between rounded-xl shadow-md border border-black/5"
            >
              <span className="text-xs font-medium text-[var(--muted)]">• Our Quality Products</span>
              <span className="text-3xl font-semibold text-[#111111]">{productCount}k+</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Illustration with Dark Teal accent */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="hidden lg:block absolute -right-5 -top-5 -bottom-5 w-3/4 bg-[#06292d] rounded-2xl" />
          <svg
            className="relative w-full rounded-xl shadow-lg"
            viewBox="0 0 400 300"
            role="img"
            aria-label="Living room illustration"
          >
            <rect width="400" height="300" fill="#d9dcdc" />
            <rect y="215" width="400" height="85" fill="#c9b9a5" />
            <rect x="205" y="30" width="110" height="150" fill="#eef0f0" stroke="#777" />
            <rect x="330" y="60" width="50" height="150" fill="#8d8f8f" />
            <path d="M130 20v35M180 20v50M240 20v30" stroke="#222" />
            <path d="M115 55h30l-8 14h-14zM165 70h30l-8 14h-14z" fill="#222" />
            <rect x="140" y="165" width="190" height="60" rx="10" fill="#9ca0a3" />
            <rect x="150" y="150" width="40" height="30" rx="6" fill="#f2c230" />
            <rect x="200" y="150" width="40" height="30" rx="6" fill="#333" />
            <rect x="30" y="150" width="40" height="65" fill="#f2efe8" />
            <ellipse cx="50" cy="150" rx="24" ry="10" fill="#e8e2d0" />
            <circle cx="240" cy="250" r="30" fill="#e7d3a3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
