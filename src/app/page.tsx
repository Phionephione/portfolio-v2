"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Background Glow */}
      <div className="magic-glow" />
      
      {/* Navigation Menu */}
      <Navbar />
      
      <main className="max-w-4xl mx-auto pt-40 px-6">
        
        {/* --- HERO SECTION --- */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-40"
        >
          {/* Identity Tag */}
          <div className="flex justify-center mb-10">
            <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-medium tracking-wide">
              CHIRAG B J <span className="text-gray-600 mx-2">|</span> FULL STACK DEVELOPER
            </span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-tight text-white">
            Building bridges between <br /> design and code
          </h1>
          
          {/* Sub-headline */}
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            I am a final-year BCA student at KLE Society&apos;s Degree College. 
            I focus on crafting intelligent digital experiences and high-performance full-stack systems.
          </p>

          {/* About Pill Button */}
          <Link href="/about">
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                <span className="text-[10px]">👤</span>
              </div>
              <span className="text-sm font-medium text-white">About — Chirag B J</span>
            </motion.div>
          </Link>
        </motion.section>

        {/* --- NEWSLETTER SECTION --- */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="p-10 md:p-20 rounded-[40px] border border-white/10 bg-gradient-to-b from-white/5 to-transparent text-center backdrop-blur-sm">
            <h2 className="text-3xl md:text-6xl font-bold mb-4 text-white">Subscribe to Chirag&apos;s Newsletter</h2>
            <p className="text-gray-400 text-lg mb-10">Insights about AI development, logic patterns, and my latest experiments.</p>
            
            <div className="max-w-md mx-auto flex flex-col md:flex-row gap-3 p-2 rounded-2xl bg-black/40 border border-white/10 focus-within:border-white/30 transition shadow-2xl">
              <input 
                type="email" 
                placeholder="Email" 
                suppressHydrationWarning={true}
                className="bg-transparent flex-1 px-4 py-3 outline-none text-sm text-white"
              />
              <button className="bg-white text-black px-8 py-3 rounded-xl text-sm font-bold hover:bg-gray-200 transition">
                Subscribe
              </button>
            </div>
          </div>
        </motion.section>

        {/* --- FOOTER SECTION --- */}
        <footer className="py-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="text-gray-500 text-sm">
            © 2026 / Chirag B J / Built with Next.js & Framer Motion
          </div>
          
          {/* Social Links */}
          <div className="flex gap-8 text-gray-400">
            <a 
              href="https://github.com/Phionephione" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <Github size={20}/>
            </a>
            <a 
              href="https://linkedin.com/in/chirag-bj" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <Linkedin size={20}/>
            </a>
            <a 
              href="https://instagram.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <Instagram size={20}/>
            </a>
            <a 
              href="mailto:chiragbj@gmail.com" 
              className="hover:text-white transition"
            >
              <Mail size={20}/>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}