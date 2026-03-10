"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  ];

  return (
    <main>
      <div className="magic-glow" />
      <Navbar />
      <div className="max-w-5xl mx-auto pt-40 px-6 pb-20">
        <h1 className="text-4xl font-bold mb-12 text-center">Gallery</h1>
        <div className="columns-1 md:columns-2 gap-4 space-y-4">
          {images.map((src, i) => (
            <motion.img 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 }}
              key={i} src={src} alt="Gallery image" className="rounded-3xl border border-white/10 w-full"
            />
          ))}
        </div>
      </div>
    </main>
  );
}