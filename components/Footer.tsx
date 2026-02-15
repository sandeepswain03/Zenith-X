"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white/40 border-t border-white/5 py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="inline-block mb-8">
            <span className="text-3xl font-bold tracking-tighter text-white">ZENITH X</span>
          </Link>
          <p className="max-w-xs mb-8">
            Redefining the boundaries of personal audio. Designed in California, engineered for the world.
          </p>
          <div className="flex gap-4">
            {["Twitter", "Instagram", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                className="hover:text-white transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Product</h4>
          <ul className="space-y-4">
            <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Specifications</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Accessories</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Company</h4>
          <ul className="space-y-4">
            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Carrers</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Press</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Zenith Audio Inc. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
