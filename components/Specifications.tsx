"use client";

import { motion } from "framer-motion";

const specs = [
  { label: "Driver Type", value: "40mm Beryllium coated" },
  { label: "Frequency Response", value: "4Hz - 40,000Hz" },
  { label: "Impedance", value: "32 Ohms" },
  { label: "Connection", value: "Bluetooth 5.3 & USB-C Audio" },
  { label: "Battery Life", value: "100 Hours (ANC Off) / 60 Hours (ANC On)" },
  { label: "Weight", value: "250g" },
];

export default function Specifications() {
  return (
    <section id="specs" className="py-24 bg-[#050505] border-t border-white/5 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
        >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Technical Specifications</h2>
            <p className="text-white/40">Build for the audiophile in everyone.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-y-6">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center py-4 border-b border-white/10 hover:border-white/30 transition-colors"
            >
              <span className="text-white/60 font-medium text-lg">{spec.label}</span>
              <span className="text-white text-xl font-light tracking-wide">{spec.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
