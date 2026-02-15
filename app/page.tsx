
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import HeadphoneScroll from "@/components/HeadphoneScroll";
import Navbar from "@/components/Navbar";
import Specifications from "@/components/Specifications";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#050505] selection:bg-white/20">
      <Navbar />
      
      {/* Hero & Scrollytelling Section */}
      <HeadphoneScroll />
      
      {/* Detailed Features Section */}
      <Features />

      {/* Specifications */}
      <Specifications />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
