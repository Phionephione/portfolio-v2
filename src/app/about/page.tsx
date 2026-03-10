"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <div className="bg-grid min-h-screen">
      <Navbar />
      <main className="max-w-5xl mx-auto pt-40 px-6 pb-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Sidebar Nav (Mobile hidden) */}
        <aside className="hidden md:block col-span-1 space-y-4 sticky top-40 h-fit">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Navigation</div>
          <div className="text-sm text-sky-400 border-l-2 border-sky-400 pl-4 py-1">Introduction</div>
          <div className="text-sm text-gray-500 hover:text-white pl-4 py-1 cursor-pointer transition">Work Experience</div>
          <div className="text-sm text-gray-500 hover:text-white pl-4 py-1 cursor-pointer transition">Technical Skills</div>
        </aside>

        {/* Main Content */}
        <div className="col-span-3 space-y-20">
          <section>
            <h2 className="text-4xl font-bold mb-8">Introduction</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              I am a final-year BCA student (2026 Batch) with a 7.13 CGPA. 
              My journey is driven by the desire to build tools that matter. 
              I specialize in Python and AI logic.
            </p>
          </section>

          <section>
            <h2 className="text-4xl font-bold mb-8">Work Experience</h2>
            <div className="space-y-12">
              <div className="relative pl-8 border-l border-white/10">
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-sky-500 rounded-full" />
                <div className="flex justify-between items-center mb-2">
                   <h3 className="text-xl font-bold">ADVI Group of Companies</h3>
                   <span className="text-sm text-gray-500">Dec 2025</span>
                </div>
                <p className="text-sky-400 text-sm mb-4">AI & Machine Learning Intern</p>
                <ul className="text-gray-400 text-sm space-y-2">
                  <li>• Developed Full Stack environment using React and Flask.</li>
                  <li>• Optimized ACC simulation with 95% accuracy.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}