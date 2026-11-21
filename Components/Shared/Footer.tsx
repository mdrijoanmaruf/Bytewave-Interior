"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStatusMsg(`Thanks! We’ll send design offers to ${email.trim()}.`);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="bg-[#06292d] text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.6 }}
        className="max-w-[1200px] mx-auto px-5 py-12 grid md:grid-cols-3 gap-8 text-sm"
      >
        {/* Brand Information */}
        <div>
          <p className="text-2xl font-semibold tracking-tight text-[#0b6b73]">
            <span className="text-white">Byte</span>
            <span className="text-[#f08a1c]">Wave</span>
            <span className="text-white"> Interior</span>
          </p>
          <p className="text-white/70 mt-3 max-w-xs leading-relaxed text-xs sm:text-sm">
            Full-service architecture &amp; luxury interior design studio. Designing bespoke residential, executive, and commercial spaces across Bangladesh.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <p className="font-medium text-base mb-3 text-white">Explore</p>
          <ul className="space-y-2 text-white/70 text-xs sm:text-sm">
            <li>
              <Link href="#collections" className="hover:text-white transition-colors">
                Spaces &amp; Architecture
              </Link>
            </li>
            <li>
              <Link href="#products" className="hover:text-white transition-colors">
                Curated Furniture
              </Link>
            </li>
            <li>
              <Link href="#why-us" className="hover:text-white transition-colors">
                Why ByteWave
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-white transition-colors">
                Book Consultation
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription Form */}
        <form onSubmit={handleSubmit} id="news" className="flex flex-col gap-3">
          <label htmlFor="em" className="font-medium text-base text-white">
            Book a Free Design Consultation
          </label>
          <p className="text-white/60 text-xs">
            Leave your email or contact number. Our lead architect will reach out within 24 hours.
          </p>
          <input
            id="em"
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email or phone number"
            className="rounded-full px-4 py-2.5 text-black bg-white focus:outline-none focus:ring-2 focus:ring-[#f08a1c] text-sm"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="bg-[#f08a1c] hover:bg-[#d97712] text-black rounded-full py-2.5 font-medium transition-colors text-sm shadow-sm cursor-pointer"
          >
            Request Consultation
          </motion.button>
          {statusMsg && (
            <p id="msg" className="text-emerald-300 text-xs mt-1" role="status">
              {statusMsg}
            </p>
          )}
        </form>
      </motion.div>

      <div className="border-t border-white/10 max-w-[1200px] mx-auto px-5">
        <p className="text-center text-white/50 text-xs py-6">
          © 2026 ByteWave Interior. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
