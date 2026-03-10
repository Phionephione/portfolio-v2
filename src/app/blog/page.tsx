"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const posts = [
  { title: "Using custom components in markdown", date: "April 20, 2025", cat: "Magic Portfolio" },
  { title: "Updating the content of Magic Portfolio", date: "April 18, 2025", cat: "Magic Portfolio" },
  { title: "Set up Mailchimp and collect emails", date: "April 16, 2025", cat: "Magic Portfolio" },
  { title: "SEO settings for Magic Portfolio", date: "April 14, 2025", cat: "Magic Portfolio" },
];

export default function Blog() {
  return (
    <main>
      <div className="magic-glow" />
      <Navbar />
      <div className="max-w-4xl mx-auto pt-40 px-6">
        <h1 className="text-4xl font-bold mb-12">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <span>Chirag B J</span> • <span>{post.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{post.title}</h3>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{post.cat}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}