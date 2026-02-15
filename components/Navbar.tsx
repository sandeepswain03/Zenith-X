"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-transparent py-6 transition-all duration-300"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <span className="text-xl md:text-2xl font-bold tracking-tighter text-white">
            ZENITH X
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {["Features", "Design", "Specs"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors tracking-wide"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <button className="bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 hover:border-transparent px-6 py-2 rounded-full text-sm font-medium transition-all duration-300">
          Pre-order
        </button>
      </div>
    </motion.header>
  );
}
